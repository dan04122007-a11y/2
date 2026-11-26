import database from "../../db.json";

let listings = database.listings.map((listing) => ({
  ...listing,
  amenities: [...(listing.amenities ?? [])],
}));

export function getListings() {
  return listings.map((listing) => ({
    ...listing,
    amenities: [...(listing.amenities ?? [])],
  }));
}

export function getListingById(id) {
  return listings.find((listing) => String(listing.id) === String(id)) ?? null;
}

export function createListing(payload) {
  const nextId = listings.reduce((max, listing) => Math.max(max, Number(listing.id) || 0), 0) + 1;
  const listing = { ...payload, id: nextId };
  listings = [listing, ...listings];
  return listing;
}

export function deleteListing(id) {
  const exists = listings.some((listing) => String(listing.id) === String(id));
  if (!exists) return false;
  listings = listings.filter((listing) => String(listing.id) !== String(id));
  return true;
}
