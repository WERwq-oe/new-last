export type Tone = "Professional" | "Funny" | "Creative" | "Minimalist" | "Edgy";

interface BioTemplate {
    structure: (keywords: string[]) => string;
}

const TEMPLATES: Record<Tone, BioTemplate[]> = {
    Professional: [
        { structure: (k) => `Helping businesses grow with ${k[0] || "innovation"}. Specialist in ${k[1] || "strategy"} and ${k[2] || "development"}.` },
        { structure: (k) => `${k[0] || "Expert"} | ${k[1] || "Consultant"} | ${k[2] || "Leader"}. Building the future of ${k[3] || "tech"}.` },
        { structure: (k) => `Dedicated to excellence in ${k[0] || "my field"}. Proven track record in ${k[1] || "delivering results"}.` },
        { structure: (k) => `Transforming ideas into reality with ${k[0] || "expertise"}. Focused on ${k[1] || "growth"} and ${k[2] || "impact"}.` },
        { structure: (k) => `Senior ${k[0] || "Professional"} with a passion for ${k[1] || "excellence"}. Driving ${k[2] || "change"} in the industry.` },
        { structure: (k) => `Empowering teams to achieve ${k[0] || "greatness"}. Expert in ${k[1] || "leadership"} and ${k[2] || "operations"}.` },
        { structure: (k) => `Building scalable solutions for ${k[0] || "modern problems"}. ${k[1] || "Tech"} enthusiast.` },
        { structure: (k) => `Strategic thinker. ${k[0] || "Problem"} solver. ${k[1] || "Innovation"} driver.` },
        { structure: (k) => `Helping you navigate the complex world of ${k[0] || "business"}. Expert advice on ${k[1] || "strategy"}.` },
        { structure: (k) => `Your partner in ${k[0] || "success"}. Delivering ${k[1] || "value"} through ${k[2] || "innovation"}.` },
    ],
    Funny: [
        { structure: (k) => `Professional ${k[0] || "napper"} by day, ${k[1] || "ninja"} by night. 🍕` },
        { structure: (k) => `I put the "elation" in ${k[0] || "public relations"}. Mostly here for the memes.` },
        { structure: (k) => `Recovering ${k[0] || "ice cream"} addict. Will code for ${k[1] || "coffee"}.` },
        { structure: (k) => `Currently starring in my own reality show titled "A Series of Unfortunate ${k[0] || "Events"}".` },
        { structure: (k) => `Born at a very young age. Expert in ${k[0] || "snacks"} and ${k[1] || "naps"}.` },
        { structure: (k) => `I’m not lazy, I’m just on ${k[0] || "energy"} saving mode.` },
        { structure: (k) => `Here to serve the cat overlords. Also doing some ${k[0] || "work"} on the side.` },
        { structure: (k) => `Trying to be a rainbow in someone's ${k[0] || "cloud"}. But mostly just a ${k[1] || "storm"}.` },
        { structure: (k) => `Life is short. Smile while you still have ${k[0] || "teeth"}.` },
        { structure: (k) => `I hold the key to world peace, but I can't find the ${k[0] || "lock"}.` },
    ],
    Creative: [
        { structure: (k) => `Crafting digital ${k[0] || "dreams"}. 🎨 ${k[1] || "Visual"} Storyteller.` },
        { structure: (k) => `Exploring the intersection of ${k[0] || "art"} and ${k[1] || "technology"}. ✨` },
        { structure: (k) => `Designing experiences that ${k[0] || "inspire"}. 🚀` },
        { structure: (k) => `Weaving words into ${k[0] || "magic"}. Creator of ${k[1] || "worlds"}.` },
        { structure: (k) => `Painting with pixels. Sculpting with ${k[0] || "code"}.` },
        { structure: (k) => `Chasing ${k[0] || "light"} and capturing ${k[1] || "shadows"}.` },
        { structure: (k) => `Turning caffeine into ${k[0] || "creativity"} since ${k[1] || "forever"}.` },
        { structure: (k) => `Curating a life of ${k[0] || "beauty"} and ${k[1] || "wonder"}.` },
        { structure: (k) => `Dreamer. Believer. ${k[0] || "Creator"}.` },
        { structure: (k) => `Making the mundane ${k[0] || "magical"}.` },
    ],
    Minimalist: [
        { structure: (k) => `${k[0] || "Creator"}. ${k[1] || "Thinker"}. ${k[2] || "Doer"}.` },
        { structure: (k) => `📍 ${k[0] || "Digital"}` },
        { structure: (k) => `Just ${k[0] || "creating"}.` },
        { structure: (k) => `${k[0] || "Art"} / ${k[1] || "Design"} / ${k[2] || "Life"}` },
        { structure: (k) => `Less is ${k[0] || "more"}.` },
        { structure: (k) => `Simply ${k[0] || "being"}.` },
        { structure: (k) => `${k[0] || "Human"}.` },
        { structure: (k) => `Building.` },
        { structure: (k) => `Here.` },
        { structure: (k) => `// ${k[0] || "Coder"}` },
    ],
    Edgy: [
        { structure: (k) => `Not your average ${k[0] || "creator"}. 💀` },
        { structure: (k) => `Disrupting ${k[0] || "everything"}. Stay mad.` },
        { structure: (k) => `Too cool for ${k[0] || "school"}.` },
        { structure: (k) => `Living on the edge of ${k[0] || "sanity"}.` },
        { structure: (k) => `Rules are for ${k[0] || "others"}.` },
        { structure: (k) => `Chaos coordinator.` },
        { structure: (k) => `Silence is better than ${k[0] || "bullshit"}.` },
        { structure: (k) => `Unapologetically ${k[0] || "me"}.` },
        { structure: (k) => `Born to be ${k[0] || "wild"}.` },
        { structure: (k) => `Everything is ${k[0] || "temporary"}.` },
    ],
};

// Advanced keyword extractor (simulated NLP)
function extractKeywords(input: string): string[] {
    const stopwords = new Set([
        "a", "an", "the", "and", "or", "but", "in", "on", "at", "to", "for", "of", "with", "is", "am", "are", "i", "my", "me",
        "im", "like", "love", "enjoy", "want", "need", "make", "do", "be", "have", "has", "had", "will", "would", "can", "could",
        "should", "shall", "may", "might", "must", "very", "really", "just", "so", "too", "quite", "rather", "somewhat", "bit",
        "lot", "much", "many", "few", "little", "some", "any", "no", "not", "never", "always", "often", "usually", "sometimes",
        "rarely", "seldom", "hardly", "ever", "almost", "nearly", "about", "around", "near", "far", "away", "back", "here", "there",
        "where", "when", "why", "how", "what", "who", "whom", "whose", "which", "that", "this", "these", "those"
    ]);

    // Clean and split input
    const words = input
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .split(/\s+/);

    // Filter stopwords and short words, then prioritize unique, descriptive words
    const keywords = words
        .filter((word) => !stopwords.has(word) && word.length > 2)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1)); // Capitalize

    // Remove duplicates
    return Array.from(new Set(keywords));
}

export function generateBio(input: string, tone: Tone): string {
    const keywords = extractKeywords(input);
    const templates = TEMPLATES[tone];

    // Select a random template
    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];

    // Generate bio
    let bio = randomTemplate.structure(keywords);

    // Fallback if bio is too short or generic (simple heuristic)
    if (bio.length < 20 && keywords.length > 0) {
        bio += ` Passionate about ${keywords[0]}.`;
    }

    return bio;
}
