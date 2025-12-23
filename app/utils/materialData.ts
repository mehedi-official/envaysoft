export const CATEGORIES = [
  { id: 'all', label: 'All', tags: ['All', 'White', 'Black', 'Beige', 'Brown', 'Silver', 'Gold', 'Platinum', 'Green', 'Red', 'Blue'] },
  { id: 'eco_leather', label: 'Eco Lether', tags: ['White', 'Black'] },
  { id: 'textile', label: 'Textile', tags: ['Beige', 'Brown'] },
  { id: 'pvc', label: 'PVC', tags: ['Silver', 'Gold', 'Platinum'] },
  { id: 'natural_leather', label: 'Natural Leather', tags: ['Green'] },
  { id: 'photo', label: 'Photo', tags: ['Red', 'Blue'] },
];

export const MATERIALS = [
  // TEXTILE
  { id: 10293, name: "T 442", category: "textile", tags: ["Beige"], thumbnail: "https://images.unsplash.com/photo-1584184924103-e310d9dc85fc?w=300&h=300&fit=crop" },
  { id: 99281, name: "C 121", category: "textile", tags: ["Beige", "Brown"], thumbnail: "https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?w=300&h=300&fit=crop" },
  { id: 44532, name: "R 890", category: "textile", tags: ["Brown"], thumbnail: "https://images.unsplash.com/photo-1610505188427-06306e938f3f?w=300&h=300&fit=crop" },
  { id: 88721, name: "E 312", category: "textile", tags: ["Beige"], thumbnail: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=300&h=300&fit=crop" },
  { id: 11209, name: "B 554", category: "textile", tags: ["Brown"], thumbnail: "https://images.unsplash.com/photo-1544441893-675973e31985?w=300&h=300&fit=crop" },

  // ECO LEATHER
  { id: 55432, name: "L 201", category: "eco_leather", tags: ["White", "Black"], thumbnail: "https://images.unsplash.com/photo-1524333891108-1bc8accb2d03?w=300&h=300&fit=crop" },
  { id: 32109, name: "X 774", category: "eco_leather", tags: ["White"], thumbnail: "https://images.unsplash.com/photo-1606901302225-2158e6bd9efd?w=300&h=300&fit=crop" },
  { id: 77821, name: "Q 109", category: "eco_leather", tags: ["Black"], thumbnail: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=300&h=300&fit=crop" },
  { id: 99012, name: "V 443", category: "eco_leather", tags: ["White", "Black"], thumbnail: "https://images.unsplash.com/photo-1533633513364-7776269666ca?w=300&h=300&fit=crop" },
  { id: 66521, name: "M 881", category: "eco_leather", tags: ["White"], thumbnail: "https://images.unsplash.com/photo-1614088219413-5813e336d353?w=300&h=300&fit=crop" },

  // PVC
  { id: 12239, name: "P 002", category: "pvc", tags: ["Silver"], thumbnail: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=300&h=300&fit=crop" },
  { id: 44920, name: "G 665", category: "pvc", tags: ["Gold", "Platinum"], thumbnail: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?w=300&h=300&fit=crop" },
  { id: 77123, name: "S 411", category: "pvc", tags: ["Platinum"], thumbnail: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=300&h=300&fit=crop" },
  { id: 33491, name: "F 902", category: "pvc", tags: ["Silver", "Gold"], thumbnail: "https://images.unsplash.com/photo-1557683316-973673baf926?w=300&h=300&fit=crop" },
  { id: 22108, name: "Z 312", category: "pvc", tags: ["Silver"], thumbnail: "https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?w=300&h=300&fit=crop" },

  // NATURAL LEATHER
  { id: 98823, name: "N 501", category: "natural_leather", tags: ["Green"], thumbnail: "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?w=300&h=300&fit=crop" },
  { id: 55410, name: "H 229", category: "natural_leather", tags: ["Green"], thumbnail: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=300&h=300&fit=crop" },
  { id: 44329, name: "J 811", category: "natural_leather", tags: ["Green"], thumbnail: "https://images.unsplash.com/photo-1523450001312-faa4e2e31f0f?w=300&h=300&fit=crop" },
  { id: 77210, name: "W 664", category: "natural_leather", tags: ["Green"], thumbnail: "https://images.unsplash.com/photo-1590736704728-f4730bb3c3af?w=300&h=300&fit=crop" },
  { id: 11902, name: "U 300", category: "natural_leather", tags: ["Green"], thumbnail: "https://images.unsplash.com/photo-1517146702251-216410159bd8?w=300&h=300&fit=crop" },

  // PHOTO
  { id: 66712, name: "K 902", category: "photo", tags: ["Red"], thumbnail: "https://images.unsplash.com/photo-1554080353-a576cf803bda?w=300&h=300&fit=crop" },
  { id: 33411, name: "D 441", category: "photo", tags: ["Blue"], thumbnail: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=300&h=300&fit=crop" },
  { id: 88120, name: "Y 109", category: "photo", tags: ["Red", "Blue"], thumbnail: "https://images.unsplash.com/photo-1493612276216-ee3925520721?w=300&h=300&fit=crop" },
  { id: 44901, name: "O 552", category: "photo", tags: ["Blue"], thumbnail: "https://images.unsplash.com/photo-1551817670-43891461f008?w=300&h=300&fit=crop" },
  { id: 22190, name: "I 332", category: "photo", tags: ["Red"], thumbnail: "https://images.unsplash.com/photo-1552168324-d612d77725e3?w=300&h=300&fit=crop" }
];


export const getTagsByCategory = (categoryID: string) => {
  const category = CATEGORIES.find(c => c.id === categoryID);
  return category ? category.tags : [];
}

const filterByCategory = (activeCategory: string) => {
  if (activeCategory === "all") {
    return MATERIALS;
  } else {
    return MATERIALS.filter(material => material.category === activeCategory);
  }
}

const filterByTags = (materials, tags: string[]) => {
  if (tags?.[0] === "All") {
    return materials;
  } else {
    return materials.filter(m => {
      return tags.length === 0 || tags.some(t => m.tags.includes(t))
    })
  }
}


export const filterMaterial = (activeCategory: string, tags: string[]) => {
  const m = filterByCategory(activeCategory);
  return filterByTags(m, tags);
}

