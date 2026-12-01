# Outdoor hero and cat: first petting action

Implement one side of the contact first, using the cat's standing crouch and a matching hero bend/reach. Do not start by playing unrelated animations at the same time.

- Use the hero's planted-foot root and the cat's four-paw root; mark one raised hand point on each hero drawing and one forehead/cheek point on each matching cat drawing. Store points relative to the registered sprite pivots, not image-sheet coordinates. Draw both in normal world depth order.
- Choose a clear pair of walkable approach spots before committing. Estimate a hero approach root from the projected hand position and cat head position, account for perspective scale at both roots, and use normal navigation to reach it. The cat remains where it stands; no root snapping or teleport. Cancel cleanly if the cat leaves, sits on furniture, or contact would require crossing an obstruction.
- Only enter the contact phase once both actors are stationary and the rendered hand and head points are within 3 native canvas pixels at the first contact. Shared timeline: 250 ms anticipation/bend, 180 ms light touch, 330 ms one slow stroke while the head follows, 240 ms pull-away with clear separation. Hold each actor's feet in place throughout. Hand and forehead may meet, not overlap the torso.
- For touch, keep the existing first-touch walking/double-touch run behavior on real approach destinations, and only let an explicit cat selection arm petting. An ordinary ground tap, keyboard move, drag, touch cancel, or a blocked/new route must not be consumed by the action. If interrupted, return control and normal standing immediately; do not move either root to compensate.
- Verify native 1:1 screenshots of approach, first contact, held contact, and release, with anchor coordinates/collision traces. Repeat with the cat occluded, a blocked approach, cancel during each phase, and reduced motion. Do not ship a contact phase if the hand misses the head or either grounded root slides.

This is a plan, not a shipped petting implementation. The standalone strap adjustment does not touch the cat or modify any movement controls.
