// src/data/verses.js

export const categories = [
  {
    id: "help-in-time-of-need",
    title: "Help in Time of Need",
    description: "Verses for when you need strength and support",
    icon: "🙏",
    color: "bg-blue-50 border-blue-200",
    subcategories: [
      {
        id: "abuse",
        name: "Abuse",
        verses: [
          {
            reference: "Mark 9:42",
            text: "If anyone causes one of these little ones—those who believe in me—to stumble, it would be better for them if a large millstone were hung around their neck and they were thrown into the sea.",
          },
          {
            reference: "1 Cor 7:2-3",
            text: "But since sexual immorality is occurring, each man should have sexual relations with his own wife, and each woman with her own husband...",
          },
        ],
      },
      {
        id: "addiction",
        name: "Addiction",
        verses: [
          {
            reference: "John 8:34-36",
            text: "Jesus replied, 'Very truly I tell you, everyone who sins is a slave to sin. Now a slave has no permanent place in the family, but a son belongs to it forever. So if the Son sets you free, you will be free indeed.'",
          },
        ],
      },
    ],
  },
  {
    id: "lifes-problems",
    title: "Help with Life's Problems",
    description: "Biblical guidance through everyday challenges",
    icon: "💡",
    color: "bg-green-50 border-green-200",
    subcategories: [
      {
        id: "anxiety",
        name: "Anxiety",
        verses: [
          {
            reference: "Philippians 4:6-7",
            text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.",
          },
          {
            reference: "Matthew 6:34",
            text: "Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own.",
          },
        ],
      },
      {
        id: "fear",
        name: "Fear",
        verses: [
          {
            reference: "Isaiah 41:10",
            text: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
          },
        ],
      },
    ],
  },
  {
    id: "faith-and-hope",
    title: "Faith & Hope",
    description: "Verses to strengthen your trust in God",
    icon: "✨",
    color: "bg-yellow-50 border-yellow-200",
    subcategories: [
      {
        id: "doubt",
        name: "Doubt",
        verses: [
          {
            reference: "Hebrews 11:1",
            text: "Now faith is confidence in what we hope for and assurance about what we do not see.",
          },
        ],
      },
      {
        id: "hope",
        name: "Hope",
        verses: [
          {
            reference: "Romans 15:13",
            text: "May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.",
          },
        ],
      },
    ],
  },
];