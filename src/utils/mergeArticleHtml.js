function normalizeText(value) {
  return String(value || '').replace(/\s+/g, ' ').trim()
}

function stripTags(html) {
  return String(html || '').replace(/<[^>]+>/g, ' ')
}

function captionTexts(html) {
  const texts = []
  const re = /<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/gi
  let match
  while ((match = re.exec(String(html || '')))) {
    const text = normalizeText(stripTags(match[1]))
    if (text) texts.push(text)
  }
  return texts
}

function nextBlock(html, index) {
  const open = html.slice(index).match(/^<(p|h[1-6]|blockquote|ul|ol|figure|div|video|iframe|img|hr)\b[^>]*>/i)
  if (!open) return null
  const tag = open[1].toLowerCase()
  const openTag = open[0]
  const openEnd = index + openTag.length
  if (tag === 'img' || tag === 'hr' || /\/\s*>$/.test(openTag)) {
    return { token: openTag, end: openEnd }
  }
  const close = new RegExp(`</${tag}\\s*>`, 'i').exec(html.slice(openEnd))
  if (!close) return { token: openTag, end: openEnd }
  const end = openEnd + close.index + close[0].length
  return { token: html.slice(index, end), end }
}

function tokenize(html) {
  const tokens = []
  const source = String(html || '')
  let i = 0
  while (i < source.length) {
    if (source[i] !== '<') {
      const next = source.indexOf('<', i)
      if (next === -1) break
      i = next
      continue
    }
    const block = nextBlock(source, i)
    if (!block) {
      i += 1
      continue
    }
    tokens.push(block.token)
    i = block.end
  }
  return tokens
}

function isMediaAnchor(token) {
  return /^<(figure|img|video|iframe)\b/i.test(String(token || '').trim())
}

function isRule(token) {
  return /^<hr\b/i.test(String(token || '').trim())
}

function primaryFile(token) {
  const urls = [...String(token || '').matchAll(/\bsrc\s*=\s*["']([^"']+)["']/gi)].map((match) => match[1])
  const preferred = urls.find((url) => /\.(mp4|webm|mov|m4v|jpe?g|png|gif|webp)(?:\?|#|$)/i.test(url)) || urls[0] || ''
  return preferred.split('?')[0].split('#')[0].split('/').pop().toLowerCase()
}

function plainOf(tokens) {
  return tokens
    .filter((token) => !isMediaAnchor(token) && !isRule(token))
    .map((token) => normalizeText(stripTags(token)))
    .filter(Boolean)
    .join('\n')
}

function splitSections(tokens) {
  const sections = [[]]
  const media = []
  for (const token of tokens) {
    if (isMediaAnchor(token)) {
      media.push(token)
      sections.push([])
    } else {
      sections[sections.length - 1].push(token)
    }
  }
  return { sections, media }
}

function dropLeakedCaptions(tokens, captionSet, bodySet) {
  return tokens.filter((token) => {
    if (isMediaAnchor(token) || isRule(token)) return true
    const text = normalizeText(stripTags(token))
    if (!text) return true
    return !(captionSet.has(text) && !bodySet.has(text))
  })
}

function figcaptionHtml(token) {
  const match = String(token || '').match(/<figcaption\b[^>]*>[\s\S]*?<\/figcaption>/i)
  return match ? match[0] : ''
}

function withEditorCaption(originalMedia, editorMedia) {
  const caption = figcaptionHtml(editorMedia)
  if (!caption || !originalMedia) return originalMedia
  if (/<figcaption\b/i.test(originalMedia)) {
    return originalMedia.replace(/<figcaption\b[^>]*>[\s\S]*?<\/figcaption>/i, caption)
  }
  if (/<\/figure>/i.test(originalMedia)) {
    return originalMedia.replace(/<\/figure>/i, `${caption}</figure>`)
  }
  return originalMedia
}

function keepRules(originalSection, editorSection) {
  const originalRules = originalSection.filter(isRule)
  if (!originalRules.length || editorSection.some(isRule)) return editorSection
  const merged = []
  let usedEditor = false
  for (const token of originalSection) {
    if (isRule(token)) {
      merged.push(token)
      continue
    }
    if (!usedEditor) {
      merged.push(...editorSection)
      usedEditor = true
    }
  }
  if (!usedEditor) merged.push(...editorSection)
  return merged
}

function slotMerge(loadedTokens, editorTokens) {
  const editorText = editorTokens.filter((token) => !isMediaAnchor(token) && !isRule(token) && normalizeText(stripTags(token)))
  let index = 0
  const parts = []
  for (const token of loadedTokens) {
    if (isMediaAnchor(token) || isRule(token) || !normalizeText(stripTags(token))) {
      parts.push(token)
      continue
    }
    if (index < editorText.length) parts.push(editorText[index])
    index += 1
  }
  while (index < editorText.length) {
    parts.push(editorText[index])
    index += 1
  }
  return parts.join('')
}

/**
 * Keep the stored story layout (figure classes, placement, size, rules).
 * Copy across only the wording the editor changed.
 */
export function mergeEditorTextIntoLayout(loadedHtml, editorHtml) {
  const loaded = String(loadedHtml || '')
  const edited = String(editorHtml || '')
  if (!loaded) return edited
  if (!edited) return loaded

  const captionSet = new Set(captionTexts(loaded))
  const bodySet = new Set(
    tokenize(loaded.replace(/<figcaption\b[^>]*>[\s\S]*?<\/figcaption>/gi, ''))
      .filter((token) => !isMediaAnchor(token))
      .map((token) => normalizeText(stripTags(token)))
      .filter(Boolean)
  )

  const loadedTokens = tokenize(loaded)
  const editorTokens = dropLeakedCaptions(tokenize(edited), captionSet, bodySet)
  if (plainOf(loadedTokens) === plainOf(editorTokens)) return loaded

  const loadedSplit = splitSections(loadedTokens)
  const editorSplit = splitSections(editorTokens)
  const sameMedia = loadedSplit.media.map(primaryFile).join('|') === editorSplit.media.map(primaryFile).join('|')
  if (!sameMedia) return slotMerge(loadedTokens, editorTokens)

  const parts = []
  for (let i = 0; i < loadedSplit.sections.length; i += 1) {
    const originalSection = loadedSplit.sections[i] || []
    const editorSection = (editorSplit.sections[i] || []).filter((token) => !isMediaAnchor(token))
    if (plainOf(originalSection) === plainOf(editorSection)) parts.push(originalSection.join(''))
    else parts.push(keepRules(originalSection, editorSection).join(''))
    if (i < loadedSplit.media.length) {
      parts.push(withEditorCaption(loadedSplit.media[i], editorSplit.media[i]))
    }
  }
  return parts.join('')
}
