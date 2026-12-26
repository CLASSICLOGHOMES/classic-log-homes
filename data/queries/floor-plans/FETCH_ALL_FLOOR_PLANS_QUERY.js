import { HAS_LOFT_FIELD } from '@/utils/plans/planKind';

// Every published floor plan, for the all-plans page at /floor-plans.
// A plan published in the Studio shows up here on its own. It does not
// have to be added to the home page's "Plans to Feature" list.
export const FETCH_ALL_FLOOR_PLANS_QUERY = `
  *[_type == "floorPlan" && defined(slug.current)]
    | order(coalesce(sortOrder, 9999) asc, name asc) {
      _id,
      name,
      "slug": slug.current,
      category,
      ${HAS_LOFT_FIELD},
      "startingPrice": select(
        startingPrice match "*[0-9a-zA-Z]*" => startingPrice,
        null
      ),
      shortDescription,
      specs{
        squareFeet,
        bedrooms,
        bathrooms,
        stories,
        dimensions
      },
      "cardImage": coalesce(cardImage, heroImage){
        asset->{url},
        hotspot
      }
    }
`;
