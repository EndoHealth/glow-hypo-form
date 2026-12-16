# glow-hypo-form

The input form for Glow's internal `/hypo` skill (video hypotheses). Claude loads
`hypo-form.js` from jsDelivr by version tag with a sha384 integrity check, so it
does not have to write the whole form each time.

This file is generated. Do not edit it here: change the source in the private
repo and rebuild with `tools/hypo_sheet.py claude-bundle`, then push a new tag.
