// Bundled fallback used when GOOGLE_PLACES_API_KEY / GOOGLE_PLACE_ID are not
// configured (or the API call fails). Real reviews from public listings.

export interface Review {
  author: string;
  rating: number;
  text: string;
  time: string;
}

export interface PlaceData {
  name: string;
  rating: number;
  user_ratings_total: number;
  address: string;
  phone: string;
  hours: string;
  price_for_two: number;
  reviews: Review[];
}

export const REVIEWS_FALLBACK: PlaceData = {
  name: "Kikki's Cafe",
  rating: 3.9,
  user_ratings_total: 1536,
  address:
    "Great Eastern Rd, Near Vivekananda Ashram, Geeta Nagar, Raipur, CG 492001",
  phone: "+91 77122 28425",
  hours: "12:00 PM – 11:00 PM (All days)",
  price_for_two: 450,
  reviews: [
    {
      author: "FAISHAL",
      rating: 5,
      text: "Awesome ambience. Interiors are beautiful with books around to read. Food can be a little pricey for Raipur but you will surely keep revisiting once you've been here. White sauce pasta and Chinese platter is amazing.",
      time: "Recent",
    },
    {
      author: "Dr. Sonam Tolani",
      rating: 4,
      text: "Good place for starters. Chinese is very tasty here. Beautiful ambience. Had hot & sour soup, manchow soup, Chinese sizzler and cold coffee. Sizzler is enough for 3–4 people.",
      time: "2 years ago",
    },
    {
      author: "Samveg Thaker",
      rating: 5,
      text: "Small place, directly on road so easy parking. 4–5 tables. Low music. Good food. Fast service. Pure vegetarian place.",
      time: "2 years ago",
    },
    {
      author: "Shashank Sahu",
      rating: 4,
      text: "Must visit with friends and family. Suggest visiting in the evening. Place isn't big but ambiance is no doubt amazing. Food taste: good 4/5. Ambiance: amazing 5/5.",
      time: "2 years ago",
    },
  ],
};
