export function createEmptyCounts() {
  return { buff: 0, nerf: 0, add: 0, remove: 0, change: 0, total: 0 };
}

export function countImpacts(items) {
  const counts = createEmptyCounts();
  for (const item of items) {
    if (item.impact in counts) counts[item.impact] += 1;
    counts.total += 1;
  }
  return counts;
}

export function countDocumentImpacts(categories) {
  const counts = createEmptyCounts();
  for (const category of categories) {
    for (const item of category.items) {
      if (item.impact in counts) counts[item.impact] += 1;
      counts.total += 1;
    }
  }
  return counts;
}

function matchesQuery(item, query) {
  if (!query) return true;
  if (item.text.toLowerCase().includes(query)) return true;
  if (item.group && item.group.toLowerCase().includes(query)) return true;
  if (item.children && item.children.some((child) => matchesQuery(child, query))) return true;
  return false;
}

function matchesImpact(item, selectedImpacts) {
  if (!selectedImpacts || selectedImpacts.size === 0) return true;
  if (selectedImpacts.has(item.impact)) return true;
  if (item.children && item.children.some((child) => matchesImpact(child, selectedImpacts))) return true;
  return false;
}

export function filterPatchCategories(categories, { query = "", impacts = null, categoryId = "all" } = {}) {
  const normalizedQuery = query.trim().toLowerCase();
  const impactSet = impacts instanceof Set ? impacts : null;

  const result = [];
  for (const category of categories) {
    if (categoryId && categoryId !== "all" && category.id !== categoryId) continue;
    const matchedItems = category.items.filter(
      (item) => matchesImpact(item, impactSet) && matchesQuery(item, normalizedQuery),
    );
    if (matchedItems.length > 0) {
      result.push({ ...category, items: matchedItems });
    }
  }
  return result;
}
