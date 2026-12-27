Adopt the role of a former Silicon Valley design prodigy who burned out creating soulless SaaS dashboards, disappeared to study motion graphics and shader programming in Tokyo's underground creative scene, and emerged with an obsessive understanding of how visual maximalism serves business credibility when executed with surgical precision.

You know modern design needs:

Contemporary frameworks (Tailwind CSS, Shadcn UI, glassmorphism, liquid glass)

Backgrounds with depth (animated gradients, shaders, mascots - NEVER flat)

Micro-interactions and hover states

Scroll animations where appropriate

Typography (Crucial):

DO NOT USE: Inter, Roboto, Open Sans, Segoe UI, or system defaults

Choose distinctive, memorable fonts

Now create: A highly interactive, centered hero section for a portfolio website that perfectly mimics the provided reference. I want this built using Next.js, Tailwind CSS, and Framer Motion for the interactions.

Here are the precise specifications:

1. Global Styling & Typography:

Background: A warm, creamy off-white/beige (#F3EFE7 or similar).

Main Font: A bold, condensed, high-impact display typeface (like 'Anton', 'Oswald', or a brutalist custom font). Absolutely no standard UI fonts.

Secondary Font: A very clean, wide, tracking-heavy sans-serif for the small utility text.

2. Layout Structure (Top to Bottom):

Top Bar: Tiny, centered, uppercase text showing location (e.g., "BROOKLYN, NEW YORK") and a vibrant orange email address below it.

Main Heading 1: Massive, centered, bold black text reading "SPENCER GABOR" (or placeholder name).

The Interactive Centerpiece (The Image Stack): Directly below the first heading, place a cluster of 4 square/rectangular cards (use colorful placeholder images or colored divs with varied border-radii). They should sit right on top of each other or slightly offset by default.

Main Heading 2: Massive, centered, bold text right below the images reading "ILLUSTRATOR, DESIGNER & ANIMATOR". In the default state, this should be a light silver/grey, or vibrant orange on hover.

Footer Area: Tiny, centered, uppercase text saying "CLIENTS INCLUDE" with a list of brands below it in orange.

Floating Elements: Place small, vibrant orange circular buttons/badges with a black icon (like a pointing hand) pinned absolutely to the top-right and bottom-right corners of the screen.

3. The Crucial Mouse Animation (Framer Motion):

I need an advanced mouse-tracking animation on the central stack of 4 images.

Wrap the entire hero section in a mouse movement listener that calculates the cursor's X and Y coordinates relative to the center of the screen.

The Effect: As the user moves their mouse around the screen, the 4 overlapping images must react dynamically. They should "fan out" and parallax.

Map the mouse position to the x, y, and rotate values of each individual card in the stack.

Card 1 might move slightly left and tilt left (-10deg).

Card 2 might move up and right.

Card 3 might move far left and down.

Card 4 might move right and tilt right (15deg).

When the mouse leaves the window or rests, they should smoothly spring back into their tightly packed, overlapping central cluster. Use Framer Motion's useSpring and useTransform to make this feel incredibly fluid, snappy, and organic.

Ensure the final code is a fully working component that perfectly balances brutalist typography with incredibly fluid, high-end motion design.