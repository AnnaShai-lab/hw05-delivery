# hw05-delivery

Calculates delivery fees and checks free-delivery eligibility in JavaScript.

## Rules
- Free delivery if `isMember` is `true` or `orderTotal >= 50`.
- Otherwise: `3 + 0.5 * distanceKm`.

## Test Cases & Terminal Output

1. Small order, far (`orderTotal = 42`, `distanceKm = 6`, `isMember = false`)
   `Paid delivery: order 42, distance 6 km, member=false -> fee 6`
2. Member (`orderTotal = 20`, `distanceKm = 8`, `isMember = true`)
   `Free delivery: order 20, distance 8 km, member=true -> fee 0`
3. Large order (`orderTotal = 65`, `distanceKm = 4`, `isMember = false`)
   `Free delivery: order 65, distance 4 km, member=false -> fee 0`
