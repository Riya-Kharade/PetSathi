document.addEventListener("DOMContentLoaded", () => {
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const clearSearchButton = document.getElementById("clear-search");
  const resultsGrid = document.getElementById("results-grid");
  const resultsHeading = document.getElementById("results-heading");
  const resultsCount = document.getElementById("results-count");
  const queryStatus = document.getElementById("query-status");
  const currentQueryLabel = document.getElementById("current-query-label");
  const activeCategoryLabel = document.getElementById("active-category-label");
  const categoryButtons = Array.from(document.querySelectorAll(".category-filter"));
  const sortSelect = document.getElementById("sort-select");
  const noResults = document.getElementById("no-results");
  const resetButton = document.getElementById("reset-search");

  if (
    !searchForm ||
    !searchInput ||
    !clearSearchButton ||
    !resultsGrid ||
    !resultsHeading ||
    !resultsCount ||
    !queryStatus ||
    !currentQueryLabel ||
    !activeCategoryLabel ||
    !sortSelect ||
    !noResults ||
    !resetButton
  ) {
    console.error("PetSathi search page: Required elements were not found.");
    return;
  }

  const categories = {
    all: "All Results",
    "pet-care": "Pet Care",
    "pet-breeds": "Pet Breeds",
    health: "Health",
    behaviour: "Behaviour",
    "pet-services": "Pet Services",
    "pet-guidance": "Pet Guidance",
    community: "Community"
  };

  // These entries correspond to existing PetSathi pages and sections.
  const searchIndex = [
    {
      title: "Explore Different Dog Breeds",
      description: "Explore popular dog breeds, their physical characteristics, temperament, grooming needs, lifespan, and exercise requirements.",
      href: "pets/dogs/breeds.html",
      icon: "🐕",
      category: "pet-breeds",
      categories: ["pet-breeds"],
      keywords: "dogs puppies breed comparison golden retriever labrador german shepherd"
    },
    {
      title: "Explore Different Cat Breeds",
      description: "Learn about cat breed characteristics, temperament, coat types, grooming requirements, and breed comparisons.",
      href: "pets/cats/breeds.html",
      icon: "🐈",
      category: "pet-breeds",
      categories: ["pet-breeds"],
      keywords: "cats kittens breeds comparison"
    },
    {
      title: "Rabbit Breeds & Characteristics",
      description: "Explore rabbit breeds, size categories, coat types, grooming routines, temperament, and side-by-side comparisons.",
      href: "pets/rabbits/breeds.html",
      icon: "🐇",
      category: "pet-breeds",
      categories: ["pet-breeds"],
      keywords: "rabbit rabbits bunny bunnies breed comparison"
    },
    {
      title: "Popular Pet Bird Species",
      description: "Discover companion bird species, their personalities, approximate size, lifespan, and care requirements.",
      href: "pets/birds/species.html",
      icon: "🐦",
      category: "pet-breeds",
      categories: ["pet-breeds"],
      keywords: "birds bird species parrot budgie cockatiel lovebird"
    },
    {
      title: "Explore Different Fish Breeds",
      description: "Explore freshwater, saltwater, and beginner-friendly aquarium fish, with species and aquarium care information.",
      href: "pets/fish/breeds.html",
      icon: "🐠",
      category: "pet-breeds",
      categories: ["pet-breeds"],
      keywords: "fish fishes aquarium aquatic species breed"
    },
    {
      title: "Popular Reptile Breeds & Care Guide",
      description: "Learn about popular pet reptiles, including leopard geckos, bearded dragons, geckos, snakes, and tortoises.",
      href: "pets/reptiles/breeds.html",
      icon: "🦎",
      category: "pet-breeds",
      categories: ["pet-breeds", "pet-care"],
      keywords: "reptile reptiles leopard gecko bearded dragon ball python corn snake tortoise"
    },
    {
      title: "Complete Guide to Dog Care",
      description: "A practical guide to daily dog care, grooming, puppy and senior care, safety, and preventive veterinary visits.",
      href: "pets/dogs/care.html",
      icon: "🐕",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "dog dogs puppy puppies grooming hygiene safety vet veterinary wellness pet health"
    },
    {
      title: "Complete Guide to Cat Care & Health",
      description: "Explore cat care routines, nutrition, coat grooming, dental care, kitten milestones, senior wellness, and vet advice.",
      href: "pets/cats/care.html",
      icon: "🐈",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "cat cats kitten kittens grooming dental wellness veterinary vet pet health"
    },
    {
      title: "Bird Care & Health Guide",
      description: "A practical guide to daily bird care, safe housing, health and wellness, and household safety.",
      href: "pets/birds/care.html",
      icon: "🐦",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "bird birds feather cage housing pet health safety wellness"
    },
    {
      title: "Rabbit Care & Health Guide",
      description: "Learn about rabbit routines, housing, grooming, hygiene, exercise, litter training, companionship, and care checklists.",
      href: "pets/rabbits/care.html",
      icon: "🐇",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "rabbit rabbits bunny bunnies grooming housing exercise pet health wellness"
    },
    {
      title: "Complete Fish Care Guide",
      description: "Learn about aquarium setup, water quality, filtration, cleaning, temperature, daily fish care, and safe acclimation.",
      href: "pets/fish/care.html",
      icon: "🐠",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "fish fishes aquarium water tank filter temperature aquatic pet health"
    },
    {
      title: "Complete Reptile Care Guide",
      description: "Explore reptile habitats, temperature, humidity, UVB lighting, nutrition, hygiene, handling, and health monitoring.",
      href: "pets/reptiles/care.html",
      icon: "🦎",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "reptile reptiles habitat enclosure humidity uvb handling pet health"
    },
    {
      title: "General Pet Care & Exotic Husbandry Guide",
      description: "Find guidance on companion pet husbandry, enclosure cleaning, health monitoring, first-aid kits, and exotic veterinarians.",
      href: "pets/other/general-care.html",
      icon: "🐾",
      category: "pet-care",
      categories: ["pet-care", "health", "pet-guidance"],
      keywords: "other pets exotic husbandry enclosure hygiene emergency first aid veterinarian"
    },
    {
      title: "Small Pets Information Guide | Hamsters, Guinea Pigs, Ferrets & More",
      description: "Compare small pets including hamsters, guinea pigs, mice, rats, gerbils, ferrets, chinchillas, and hedgehogs.",
      href: "pets/other/small-pets.html",
      icon: "🐹",
      category: "pet-guidance",
      categories: ["pet-guidance", "pet-care"],
      keywords: "small pets hamster guinea pig mice rats gerbil ferret chinchilla hedgehog habitat adoption"
    },
    {
      title: "Dog Food & Nutrition Guide",
      description: "Explore balanced dog diets, safe and toxic foods, age-based feeding, schedules, recipes, and nutrition FAQs.",
      href: "pets/dogs/food.html",
      icon: "🐕",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "dog dogs puppy pet nutrition food diet feeding healthy toxic foods"
    },
    {
      title: "Cat Food & Nutrition Guide | Healthy Food, Happy Cats",
      description: "Learn about feline dietary needs, protein, food types, feeding schedules, foods to avoid, and hydration.",
      href: "pets/cats/nutrition.html",
      icon: "🐈",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "cat cats kitten pet nutrition food diet feeding hydration"
    },
    {
      title: "Bird Food & Nutrition Guide | Healthy Diet for Happy Birds",
      description: "Learn about balanced bird diets, safe fruits and vegetables, foods to avoid, and species-specific feeding.",
      href: "pets/birds/nutrition.html",
      icon: "🐦",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "bird birds parrot budgie cockatiel pet nutrition food diet feeding"
    },
    {
      title: "Rabbit Food & Nutrition Guide",
      description: "Explore grass hay, leafy vegetables, measured pellets, safe fruits, foods to avoid, and healthy rabbit feeding routines.",
      href: "pets/rabbits/nutrition.html",
      icon: "🐇",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "rabbit rabbits bunny hay vegetables pet nutrition food diet feeding"
    },
    {
      title: "Complete Fish Nutrition Guide",
      description: "Learn about fish food, species-specific diets, feeding schedules, foods to avoid, and healthy feeding tips.",
      href: "pets/fish/nutrition.html",
      icon: "🐠",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "fish fishes aquarium pet nutrition food diet feeding herbivore carnivore"
    },
    {
      title: "Reptile Nutrition & Feeding Guide",
      description: "Explore species-specific reptile diets, feeder insects, safe greens, supplements, feeding schedules, and routines.",
      href: "pets/reptiles/nutrition.html",
      icon: "🦎",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "reptile reptiles pet nutrition food diet feeding insects calcium greens"
    },
    {
      title: "Dog Health & Wellness",
      description: "Explore dog health and wellness topics, preventive care, and signs that may need veterinary attention.",
      href: "pets/dogs/health.html",
      icon: "🩺",
      category: "health",
      categories: ["health", "pet-care"],
      keywords: "dog dogs puppy pet health wellness veterinary vet preventive care"
    },
    {
      title: "Rabbit Health & Wellness Guide",
      description: "Learn about healthy rabbit signs, common health problems, warning signs, dental and digestive health, and preventive care.",
      href: "pets/rabbits/health.html",
      icon: "🩺",
      category: "health",
      categories: ["health", "pet-care"],
      keywords: "rabbit rabbits bunny pet health wellness dental digestive veterinarian"
    },
    {
      title: "Fish Health and Wellness Guide",
      description: "Recognize healthy fish, common diseases, illness warning signs, water quality needs, and preventive aquatic care.",
      href: "pets/fish/health.html",
      icon: "🩺",
      category: "health",
      categories: ["health", "pet-care"],
      keywords: "fish fishes aquarium aquatic pet health wellness disease ich fin rot"
    },
    {
      title: "Reptile Health & Wellness Guide",
      description: "Explore reptile health topics including common problems, metabolic bone disease, respiratory care, and prevention.",
      href: "pets/reptiles/health.html",
      icon: "🩺",
      category: "health",
      categories: ["health", "pet-care"],
      keywords: "reptile reptiles pet health wellness shedding respiratory digestive"
    },
    {
      title: "Bird Safety Guide",
      description: "Find practical ways to protect pet birds from common household hazards.",
      href: "pets/birds/safety.html",
      icon: "🐦",
      category: "pet-care",
      categories: ["pet-care"],
      keywords: "bird birds pet safety hazards home household"
    },
    {
      title: "Rabbit Safety Guide",
      description: "Learn about rabbit safety at home and outdoors, including hazards, food and plant safety, handling, and emergency care.",
      href: "pets/rabbits/safety.html",
      icon: "🐇",
      category: "pet-care",
      categories: ["pet-care"],
      keywords: "rabbit rabbits bunny pet safety home outdoors plants emergency"
    },
    {
      title: "Fish Safety & Aquarium Protection",
      description: "Learn about aquarium stability, water parameters, equipment maintenance, fish compatibility, acclimation, and emergencies.",
      href: "pets/fish/safety.html",
      icon: "🐠",
      category: "pet-care",
      categories: ["pet-care"],
      keywords: "fish fishes aquarium pet safety tank water equipment"
    },
    {
      title: "Reptile Safety Guide",
      description: "Find practical reptile safety tips for handling, household hazards, enclosure care, and hygiene.",
      href: "pets/reptiles/safety.html",
      icon: "🦎",
      category: "pet-care",
      categories: ["pet-care"],
      keywords: "reptile reptiles pet safety handling household hazards enclosure hygiene"
    },
    {
      title: "Dog Training & Behaviour Guide",
      description: "Learn positive reinforcement, foundational obedience, puppy and house training, leash manners, and common behaviour solutions.",
      href: "pets/dogs/training.html",
      icon: "🐕",
      category: "behaviour",
      categories: ["behaviour", "pet-guidance"],
      keywords: "dog dogs puppy training behaviour behavior positive reinforcement obedience leash"
    },
    {
      title: "Understanding Cat Behaviour & Training Guide",
      description: "Explore cat behaviour, body language, positive training, enrichment, and common feline habits.",
      href: "pets/cats/behaviour.html",
      icon: "🐈",
      category: "behaviour",
      categories: ["behaviour", "pet-guidance"],
      keywords: "cat cats kitten behaviour behavior body language training enrichment"
    },
    {
      title: "Bird Behaviour & Enrichment",
      description: "Learn about bird behaviour, communication, positive training, enrichment, and social bonding.",
      href: "pets/birds/behaviour.html",
      icon: "🐦",
      category: "behaviour",
      categories: ["behaviour", "pet-guidance"],
      keywords: "bird birds behaviour behavior communication training enrichment bonding"
    },
    {
      title: "Understand Every Hop, Binky & Bunny Behaviour",
      description: "Understand rabbit body language, binkies, communication, bonding, stress signals, reward-based training, and enrichment.",
      href: "pets/rabbits/behaviour.html",
      icon: "🐇",
      category: "behaviour",
      categories: ["behaviour", "pet-guidance"],
      keywords: "rabbit rabbits bunny binky behaviour behavior communication stress training"
    },
    {
      title: "Understanding Fish Behaviour",
      description: "Explore fish swimming patterns, social behaviour, territorial dynamics, feeding habits, stress signals, and enrichment.",
      href: "pets/fish/behaviour.html",
      icon: "🐠",
      category: "behaviour",
      categories: ["behaviour", "pet-guidance"],
      keywords: "fish fishes aquarium behaviour behavior swimming social territorial stress"
    },
    {
      title: "Reptile Behaviour Guide",
      description: "Understand reptile body language, natural instincts, stress signals, responsible interaction, and species-specific behaviour.",
      href: "pets/reptiles/behaviour.html",
      icon: "🦎",
      category: "behaviour",
      categories: ["behaviour", "pet-guidance"],
      keywords: "reptile reptiles behaviour behavior body language instincts stress"
    },
    {
      title: "Dog Walking & Exercise Guide",
      description: "Explore daily walking needs, outdoor activities, walking accessories, safety, weather, and after-walk care.",
      href: "pets/dogs/walking.html",
      icon: "🐕",
      category: "pet-services",
      categories: ["pet-services", "pet-care"],
      actionLabel: "Explore Guide",
      keywords: "dog dogs puppy walking exercise daily walk outdoor fitness safety service"
    },
    {
      title: "Complete Pet Care Services for Your Beloved Companions",
      description: "Explore PetSathi's services, including walking, care, health and wellness, training, nutrition, and pet care guides.",
      href: "services/index.html",
      icon: "🧭",
      category: "pet-services",
      categories: ["pet-services", "pet-guidance"],
      keywords: "pet services dog walking pet sitting grooming training wellness"
    },
    {
      title: "Find a Walking Companion",
      description: "Discover walking companions for dogs and explore caregiver information for other companion animals.",
      href: "walker/index.html",
      icon: "🚶",
      category: "pet-services",
      categories: ["pet-services"],
      keywords: "walker dog walking companion caregiver walkers"
    },
    {
      title: "Pet Guidance",
      description: "Explore general educational information about nutrition, exercise, grooming, and responsible pet care.",
      href: "services/guidance.html",
      icon: "📘",
      category: "pet-guidance",
      categories: ["pet-guidance", "pet-care"],
      keywords: "pet guidance nutrition exercise grooming responsible care"
    },
    {
      title: "Pet Care",
      description: "Discover introductory care topics to help make everyday life comfortable and enriching for pets.",
      href: "services/pet-care.html",
      icon: "💚",
      category: "pet-guidance",
      categories: ["pet-guidance", "pet-care"],
      keywords: "pet care everyday comfort enrichment"
    },
    {
      title: "Explore Pet Categories & Care Guides",
      description: "Browse dogs, cats, birds, rabbits, reptiles, and aquatic companions, with breed, care, and nutrition guides.",
      href: "pets/index.html",
      icon: "🐾",
      category: "pet-guidance",
      categories: ["pet-guidance", "pet-care", "pet-breeds"],
      keywords: "all pets animals species dogs cats birds rabbits reptiles fish breeds care nutrition"
    },
    {
      title: "Pet Adoption",
      description: "Explore ethical adoption, animal rescue partnerships, homecoming checklists, and guidance for welcoming a rescued pet.",
      href: "services/index.html#service-pet-adoption",
      icon: "🏡",
      category: "pet-services",
      categories: ["pet-services", "pet-guidance"],
      keywords: "pet adoption adopt rescued rescue shelter homecoming"
    },
    {
      title: "Community Guidelines",
      description: "Learn about expected behaviour, pet welfare standards, safety practices, and responsibilities for PetSathi members.",
      href: "community-guidelines.html",
      icon: "🤝",
      category: "community",
      categories: ["community"],
      keywords: "community members behaviour behavior safety welfare responsibilities"
    },
    {
      title: "Reviews & Ratings",
      description: "Read sample PetSathi reviews, explore service feedback, and share your own experience.",
      href: "reviews.html",
      icon: "⭐",
      category: "community",
      categories: ["community", "pet-services"],
      keywords: "community reviews ratings feedback experience service"
    },
    {
      title: "Notifications",
      description: "Stay updated with PetSathi alerts, pet care reminders, walking logs, booking confirmations, and announcements.",
      href: "notifications.html",
      icon: "🔔",
      category: "community",
      categories: ["community"],
      keywords: "community notifications alerts reminders walking bookings announcements"
    }
  ];

  const categoryCountElements = new Map(
    Object.keys(categories).map((category) => [
      category,
      document.getElementById(`count-${category}`)
    ])
  );
  const suggestionButtons = document.querySelectorAll("[data-suggestion]");
  const queryParams = new URLSearchParams(window.location.search);
  const validCategories = Object.keys(categories);
  const requestedCategory = queryParams.get("category");

  let activeCategory = validCategories.includes(requestedCategory)
    ? requestedCategory
    : "all";

  searchInput.value = queryParams.get("q") || "";
  let committedSearchState = {
    query: searchInput.value.trim(),
    category: activeCategory
  };

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .replace(/\s+/g, " ");
  }

  function matchesToken(text, token) {
    return normalizeText(text).split(" ").some((word) =>
      word === token ||
      (token.length >= 2 && word.startsWith(token) && word.length - token.length <= 6) ||
      (token.length > 3 && word.includes(token))
    );
  }

  function matchesQuery(result, tokens) {
    if (tokens.length === 0) return true;

    const searchableText = normalizeText(
      `${result.title} ${result.description} ${result.keywords} ${
        result.categories.map((category) => categories[category]).join(" ")
      }`
    );

    return tokens.every((token) => matchesToken(searchableText, token));
  }

  function relevanceScore(result, tokens) {
    const title = normalizeText(result.title);
    const searchableText = `${result.description} ${result.keywords}`;

    return tokens.reduce((score, token) => {
      if (matchesToken(title, token)) return score + 5;
      if (matchesToken(searchableText, token)) return score + 2;
      return score;
    }, 0);
  }

  function createResultCard(result, index) {
    const card = document.createElement("article");
    card.className = "search-result-card";
    card.dataset.order = String(index);

    const visual = document.createElement("div");
    visual.className = "result-image";
    visual.setAttribute("aria-hidden", "true");

    const icon = document.createElement("span");
    icon.className = "result-icon";
    icon.textContent = result.icon;
    visual.appendChild(icon);

    const badge = document.createElement("span");
    badge.className = "result-badge";
    badge.textContent = categories[result.category];
    visual.appendChild(badge);
    card.appendChild(visual);

    const body = document.createElement("div");
    body.className = "result-card-body";

    const meta = document.createElement("div");
    meta.className = "result-card-meta";
    meta.textContent = categories[result.category].toUpperCase();
    body.appendChild(meta);

    const heading = document.createElement("h3");
    const titleLink = document.createElement("a");
    titleLink.href = result.href;
    titleLink.textContent = result.title;
    heading.appendChild(titleLink);
    body.appendChild(heading);

    const description = document.createElement("p");
    description.textContent = result.description;
    body.appendChild(description);

    const action = document.createElement("a");
    action.className = "result-link";
    action.href = result.href;
    const actionLabel = result.actionLabel || (
      result.categories.includes("community")
        ? "View Details"
        : result.categories.includes("pet-services")
          ? "Explore Service"
          : "Explore More"
    );
    action.append(
      document.createTextNode(
        `${actionLabel} `
      )
    );
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    action.appendChild(arrow);
    body.appendChild(action);

    card.appendChild(body);
    return card;
  }

  function createSearchUrl(query, category) {
    const url = new URL(window.location.href);

    if (query.trim()) {
      url.searchParams.set("q", query.trim());
    } else {
      url.searchParams.delete("q");
    }

    if (category === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", category);
    }

    return url;
  }

  function updateSearchUrl(query) {
    const url = createSearchUrl(query, activeCategory);
    window.history.replaceState(window.history.state, "", url);
  }

  function commitSearchUrl(query) {
    const nextState = {
      query: query.trim(),
      category: activeCategory
    };
    const stateIsUnchanged =
      nextState.query === committedSearchState.query &&
      nextState.category === committedSearchState.category;

    if (stateIsUnchanged) {
      updateSearchUrl(query);
      return;
    }

    const previousUrl = createSearchUrl(
      committedSearchState.query,
      committedSearchState.category
    );
    window.history.replaceState(window.history.state, "", previousUrl);

    const nextUrl = createSearchUrl(nextState.query, nextState.category);
    window.history.pushState(window.history.state, "", nextUrl);
    committedSearchState = nextState;
  }

  function renderResults() {
    const query = searchInput.value.trim();
    const tokens = normalizeText(query).split(" ").filter(Boolean);
    const matchingQuery = searchIndex
      .map((result, index) => ({ result, index }))
      .filter(({ result }) => matchesQuery(result, tokens));

    const categoryMatches = matchingQuery.filter(({ result }) =>
      result.categories.includes(activeCategory) || activeCategory === "all"
    );

    categoryCountElements.forEach((element, category) => {
      if (!element) return;
      const count = category === "all"
        ? matchingQuery.length
        : matchingQuery.filter(({ result }) =>
          result.categories.includes(category)
        ).length;
      element.textContent = String(count);
    });

    const sortMode = sortSelect.value;
    categoryMatches.sort((a, b) => {
      if (sortMode === "az") {
        return a.result.title.localeCompare(b.result.title);
      }

      if (sortMode === "za") {
        return b.result.title.localeCompare(a.result.title);
      }

      if (tokens.length > 0) {
        const scoreDifference =
          relevanceScore(b.result, tokens) - relevanceScore(a.result, tokens);
        if (scoreDifference !== 0) return scoreDifference;
      }

      return a.index - b.index;
    });

    const fragment = document.createDocumentFragment();
    categoryMatches.forEach(({ result, index }) => {
      fragment.appendChild(createResultCard(result, index));
    });
    resultsGrid.replaceChildren(fragment);

    const categoryLabel = categories[activeCategory];
    const count = categoryMatches.length;
    const resultNoun = `result${count === 1 ? "" : "s"}`;
    const queryDescription = query ? ` for "${query}"` : "";
    const categoryDescription = activeCategory === "all"
      ? ""
      : ` in ${categoryLabel}`;

    resultsHeading.textContent = query
      ? `Search results for "${query}"`
      : categoryLabel;
    activeCategoryLabel.textContent = categoryLabel;
    currentQueryLabel.textContent = query || "All topics";
    clearSearchButton.hidden = !query;

    if (count === 0) {
      resultsCount.textContent = `No results found${queryDescription}${categoryDescription}.`;
      queryStatus.textContent = `No matching PetSathi pages${queryDescription}${categoryDescription}.`;
      noResults.hidden = false;
      resultsGrid.hidden = true;
    } else {
      resultsGrid.hidden = false;
      noResults.hidden = true;

      if (query) {
        resultsCount.textContent =
          `Found ${count} ${resultNoun}${queryDescription}${categoryDescription}.`;
        queryStatus.textContent =
          `Showing ${count} matching ${resultNoun}${categoryDescription}.`;
      } else if (activeCategory !== "all") {
        resultsCount.textContent =
          `Showing ${count} ${resultNoun} in ${categoryLabel}.`;
        queryStatus.textContent = `Browsing ${categoryLabel}.`;
      } else {
        resultsCount.textContent =
          `Showing all ${count} PetSathi resources.`;
        queryStatus.textContent = "Showing all PetSathi resources.";
      }
    }

    categoryButtons.forEach((button) => {
      const isActive = button.dataset.category === activeCategory;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

  }

  searchInput.addEventListener("input", () => {
    renderResults();
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    commitSearchUrl(searchInput.value);
    renderResults();
  });

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category || "all";
      commitSearchUrl(searchInput.value);
      renderResults();
    });
  });

  sortSelect.addEventListener("change", renderResults);

  clearSearchButton.addEventListener("click", () => {
    searchInput.value = "";
    commitSearchUrl(searchInput.value);
    renderResults();
    searchInput.focus();
  });

  suggestionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      searchInput.value = button.dataset.suggestion || "";
      activeCategory = "all";
      commitSearchUrl(searchInput.value);
      renderResults();
      searchInput.focus();
    });
  });

  resetButton.addEventListener("click", () => {
    searchInput.value = "";
    activeCategory = "all";
    sortSelect.value = "relevance";
    commitSearchUrl(searchInput.value);
    renderResults();
    searchInput.focus();
  });

  window.addEventListener("popstate", () => {
    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get("category");

    searchInput.value = params.get("q") || "";
    activeCategory = validCategories.includes(requestedCategory)
      ? requestedCategory
      : "all";
    committedSearchState = {
      query: searchInput.value.trim(),
      category: activeCategory
    };

    renderResults();
    updateSearchUrl(searchInput.value);
  });

  renderResults();
  updateSearchUrl(searchInput.value);
});
