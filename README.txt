HR Hijabs - one-page shop website (prices in UGX)

FILES
  index.html  the page layout
  style.css   colours and design (change colours at the top, in :root)
  data.js     YOUR SHOP: WhatsApp numbers, contact details, categories and all products  <-- edit this one
  script.js   makes the page work (you normally do not need to touch it)
  images/     all pictures

1) ADD YOUR WHATSAPP NUMBERS (data.js, near the top)
     whatsapp: { hijabs: "256XXXXXXXXX", veils: "256XXXXXXXXX" }
   Country code first, digits only (no +, spaces or dashes). Example: 256771234567.
   The Buy button on a hijab opens the "hijabs" number. The Buy button on a veil opens the "veils" number.
   Until you replace the XXXX, tapping Buy shows a reminder instead of opening WhatsApp.
   Also update phoneDisplay, email, address, hours and social links in the same place.

2) CHANGE A PRODUCT
   Open data.js, find the product in PRODUCTS and change name, price, colours, description or images.
   price is a number with no commas (25000). Set oldPrice to 0 if there is no discount.

3) ADD A PRODUCT
   Copy one whole product block { ... }, paste it after a comma, give it a new id.
   Use category "chiffon", "jersey", "satin", "instant" (hijabs) or "niqab" (veils).
   sections decides where it shows: "new" = New Stock, "frequent" = Frequently Bought, "best" = Best Sellers.

4) REPLACE PICTURES (all in index.html)
   Put your photos in the images folder. Then open index.html and find the block marked
   "EDIT YOUR PICTURES HERE" (near the bottom). Write your file names between the quotes:
   logo, hero photo, the two banners, category cards and every product's pictures.
   First product picture = main picture on the cards, the others show in the View pop-up.
   Portrait photos (4:5) look best. The current photos are cropped from a design image and
   the veil pictures are grey placeholders.

5) PUBLISH
   Upload all files and the images folder to GitHub or drag the folder onto Netlify.
