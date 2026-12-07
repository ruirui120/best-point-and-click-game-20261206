# Moth Post

The sea swallowed Bellwether Street years ago. Tonight the night clerk has a letter for it, and one last courier moth is waiting at the window. **Moth Post** is a short, original point-and-click adventure set behind the counter of the Lantern Office. Read an old letter, work the sorting press, and give a lost street its post.

## How to play

Open `game/index.html` in desktop Chrome, including directly from disk, or serve the `game/` directory with any static server. All the art, game logic, and synthesized sound play offline.

- Click a marked object in the room to examine it. Talk to Rue and use the dialogue action to take her letter.
- Click a mailbag item to hold it, then click another item or a scene object to use them together. Click the held item again or press Escape to put it down.
- Use the letter's clues to stamp a waybill at the sorting press. Bring the finished delivery to the courier.
- With a keyboard, use Tab or Shift+Tab to move and Enter or Space to activate. In the office, 1–3 visit the three marked hotspots and I focuses the mailbag. Escape closes a close-up. The sound and field notes controls are in the header.

## Local packaging

With Node.js 22.18 or later, run `MAKEFUN_OUTPUT_DIR=/tmp/moth-post-output node main.ts`. The program copies the playable files and the four browser screenshots and writes the kit's canonical `dossier.json`.

<details>
<summary>Artwork and generation prompts</summary>

The built-in ImageGen tool painted the [office](game/art/lantern-office.webp), [harbor](game/art/dawn-flight.webp), and [postage print](game/art/bellwether-print.webp). The [Rue](game/art/rue.webp) and [Purl](game/art/purl.webp) portrait stamps are crops from the office painting. The mailbag objects, symbols, postal mark, and press are drawn by the game. The four screenshots are browser captures.

**Office**

Use case: illustration-story. Original hand-painted panoramic background art for a narrative point-and-click adventure, "Moth Post". VERY WIDE landscape composition, aspect ratio as wide as possible, about 2.6:1. Wide establishing view inside an old night post office in a whimsical port town, looking across a long maple sorting counter. An antique chunky wine-red and burnished brass manual ticket stamping press with a long upright lever and fat foot sits on the workbench at 21% across. The focal character, at 45% across, is an expressive middle-aged female night clerk with brown skin, wavy short silver hair, tiny round spectacles, long nose, rust wool scarf, blue-green jacket, cream shirt sleeves, leaning with her elbows based on the counter, clearly readable warmly smiling face. The other focal point at 76% across is one magnificent oversize furry pale apricot rosy maple moth, broad cream and coral striped wings spreading diagonally and feathery antennae, sitting atop a little burgundy outgoing mail crate on counter, facing us. Tall arched mullioned window behind moth reveals a luminous deep teal nocturnal harbor, a few warm lit windows, crescent moon and stars. Cubbyholes of envelopes, hanging copper pendant lights, brass wall pipes, an old postal scale, geranium, wooden beams, postcards. Dark shadowed upper left of room with little salient detail for a small title overlay in game. Bold distinctive traditional painted storybook print illustration: opaque gouache shapes, confident fine dark umber ink linework, scratched colored-pencil highlights, subtle dry brush and paper grain, strong silhouettes, nuanced wood, little printed marks, detailed but edited. Deep near-black aubergine timber, brick red/coral, verdigris blue, lamp saffron, pale apricot cream. Luminous amber light spilling across character, worktop and moth. Atmosphere of a place really lived in. Side view at counter height, foreground left mail sack and wooden boards, exquisite cinematic composition with generous breathing room. The key objects and character must fit fully in the central 75% of image height so top and bottom can be cropped. Full bleed single illustration, no frames, no readable text, no letters, no labels, no logos, NO UI, no panels.

**Harbor**

Use case: illustration-story. A panoramic full-bleed landscape gouache illustration for the ending of an original fable "Moth Post". Very wide horizontal composition 2.6:1. From the eaves of a port town's old post office at first light, a single magnificent giant rosy maple moth is already aloft in the middle-right sky above tiled rooftops and the black blue sea. Pale golden fur, four broad scalloped cream and pink-banded wings opened in flight, feathery antennae, a small precious red and cream airmail envelope tied beneath it with thread. Its silhouette clear against the warm coral light of the horizon. Second and third planes of deep navy and desaturated plum harbor roofs, distant slightly crooked bell tower rising out of a little tidal island on the far left edge, reflecting warm light on the tide, small sailing vessels, seagulls in distance. Enormous dramatic sky, opening from deep verdigris teal at upper left through dusky lilac clouds to luminous buttery orange, pink and gold on the right. Frame the view lightly with the dark copper eaves and foliage top corners. Leave dark calm space lower left over the foreground roofs, for legible in-game ending text applied later. Look of an exquisite vintage storybook illustration: rich opaque handpainted gouache shapes, confident delicate dark brown ink lines, dry brush and fine colored-pencil marks, softly weathered paper grain; distinct shapes, no photo or 3d. Evocative, moving, homecoming at dawn. No type, no characters other than moth, no graphic frame, no buttons, no lettering, no interface.

**Postage print**

Use case: illustration-story. A single collectible illustrated vintage postage stamp design, upright aspect ratio 4:5. Art only, full bleed, no numbers, no words, no typography, no perforations or border. Intricate and beautiful two-color woodcut engraving in dark ink teal and warm muted ochre on buttery cream rag paper. Nighttime seascape: a tiny crooked bell tower on a rock just beyond cresting tidal waves, a setting sun with sharp long rays and one small moth in the foreground. Dramatic, sweeping crisp incised contour lines, coarse hatching, worn antique ink coverage, restrained graphic silhouette. Printed by hand in a fictional tidal village. Fills the entire print, nothing outside it, no enclosing mockup.

</details>

## make.fun bounty

[Best point-and-click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000) · Referral code `wp99nnnj`

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/ruirui120/best-point-and-click-game-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/ruirui120/best-point-and-click-game-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

<sub>Entered on [make.fun](https://make.fun/?ref=wp99nnnj&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
