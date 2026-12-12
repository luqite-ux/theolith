export function indexableRobots(existing: Record<string, unknown> = {}) {
  if (existing.index === false) return existing
  return { ...existing, 'max-image-preview': 'large' as const }
}

export function imageLoadingProps({ critical = false, aboveFold = false } = {}) {
  return {
    loading: (critical || aboveFold ? 'eager' : 'lazy') as 'eager' | 'lazy',
    fetchPriority: (critical ? 'high' : 'auto') as 'high' | 'auto',
  }
}

export function qualifiedRel(existing = '', kind: 'editorial' | 'sponsored' | 'ugc' = 'editorial') {
  if (!['editorial', 'sponsored', 'ugc'].includes(kind)) throw new Error('Unknown link relationship')
  return [...new Set([...existing.split(/\s+/).filter(Boolean), ...(kind === 'editorial' ? [] : [kind])])].join(' ')
}
