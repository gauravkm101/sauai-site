// Builds the exam photo/signature size pages. Run from the site root:  node _build/exam-pages.js
// Every number below was read in the official notice named in `src` (date in CHECKED).
// GitHub Pages does not publish folders that start with an underscore.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const CHECKED = '25 December 2026', ISO = '2026-12-25';
const PLAY = c => `https://play.google.com/store/apps/details?id=in.sauai.app&amp;referrer=utm_source%3Dexam_${c}`;
const link = (u, t) => `<a href="${u.replace(/&/g, '&amp;')}" rel="nofollow noopener">${t}</a>`;

const SSC = 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/';
const pages = [
{
  slug: 'ssc-photo-signature-size', code: 'ssc', exam: 'SSC',
  hub: ['SSC CGL, CHSL, GD, Stenographer', 'Live photo in the form, no file', '10–20 KB, about 6.0 × 2.0 cm'],
  title: 'SSC Signature Size 10–20 KB and Photo Rules: CGL, CHSL, GD',
  desc: 'SSC form signature size in KB, cm and pixels for CGL, CHSL, GD Constable and Stenographer 2026, how the live photo works, and what gets a form rejected. Checked in the official notices.',
  h1: 'SSC form: signature size and photo rules',
  short: 'SSC does not ask for a photo file. The form takes a <strong>live photo</strong> with your camera. The only image you prepare is your <strong>signature: JPG, 10 to 20 KB, about 6.0 cm wide and 2.0 cm high</strong>. At 300 DPI that is 709 × 236 pixels.',
  rows: [
    ['Photo', 'Taken live inside the form', 'No file to upload', '—'],
    ['Signature', 'About 6.0 × 2.0 cm (709 × 236 px at 300 DPI)', '10 to 20 KB', 'JPG / JPEG'],
  ],
  body: `<h2>Is it 6 × 2 cm or 4 × 2 cm?</h2>
<p>Both numbers are in circulation, and the reason is in the notices themselves. The CGL 2026 and CHSL 2026 notices say <strong>6.0 × 2.0 cm</strong> in the main rules, but a later annexure of the same notice still says 4.0 × 2.0 cm. The GD Constable 2026 and Stenographer 2026 notices say 6.0 × 2.0 cm only. We would follow 6.0 × 2.0 cm, because it is in the main rules of all four. The KB range, 10 to 20 KB, is the same everywhere.</p>
<h2>Rules for the live photo</h2>
<ul>
<li>Good light and a plain background.</li>
<li>Camera at eye level, face straight towards it and fully inside the marked area.</li>
<li>No cap, no mask, no glasses.</li>
<li>Do not photograph an old photo. SSC says such forms are rejected.</li>
</ul>
<h2>What gets an SSC signature rejected</h2>
<ul>
<li><strong>Blurred.</strong> Shoot in daylight and hold the phone flat above the paper.</li>
<li><strong>Miniature.</strong> A tiny signature in the middle of a white sheet fails even when the KB is right. Crop close to the ink.</li>
<li><strong>Tilted.</strong> The GD notice asks for the signature to be horizontal.</li>
</ul>
<p>The notices add one exception: forms filled through Aadhaar-based authentication are not rejected on these photo and signature grounds.</p>`,
  app: [['Signature', '709', '236', '10', '20']],
  faq: [
    ['What is the SSC signature size in KB and pixels?', '10 to 20 KB in JPG. SSC gives the size in centimetres, about 6.0 × 2.0 cm. At 300 DPI that is 709 × 236 pixels.'],
    ['Can I upload a passport photo in the SSC form?', 'No. In the 2026 forms for CGL, CHSL, GD and Stenographer the photo is taken live with the camera while you fill the form. Taking a photo of an old photo can get the form rejected.'],
    ['Can I wear glasses in the SSC live photo?', 'No. The notices say no cap, mask or glasses while the photo is being taken.'],
  ],
  hing: 'SSC me photo ki file upload nahi hoti, form camera se live photo leta hai. Aapko sirf signature taiyaar karna hai: JPG, 10 se 20 KB, lagbhag 6 × 2 cm. Safed kagaz par sign karo, din ki roshni me photo lo, aur sign ke paas tak crop karo.',
  src: [
    [SSC + 'Notice_of_adv_cgl_2026.pdf', 'SSC CGL 2026 notice (paras 9.4 to 9.6)'],
    [SSC + 'Notice_of_adv_chsl_2026.pdf', 'SSC CHSL 2026 notice (paras 9.4 to 9.6)'],
    [SSC + 'Notice_of_CTGD_2026.pdf', 'SSC GD Constable 2026 notice (paras 8.4 to 8.7)'],
    [SSC + 'Notice_of_adv_steno_2026.pdf', 'SSC Stenographer 2026 notice'],
  ],
},
{
  slug: 'upsc-photo-signature-size', code: 'upsc', exam: 'UPSC',
  hub: ['UPSC (all exams on the online portal)', '20–200 KB, white background, face 75%', '20–100 KB, three signatures in one image'],
  title: 'UPSC Photo Size 20–200 KB and Triple Signature 20–100 KB',
  desc: 'UPSC form photo and signature size: photo 20–200 KB with 75% face, three signatures in one image of 20–100 KB and 350–500 pixels, plus the live photo match. From the official UPSC instructions.',
  h1: 'UPSC form: photo and signature size',
  short: '<strong>Photo: JPG, 20 to 200 KB</strong>, plain white background, face filling about 75% of the picture. <strong>Signature: JPG, 20 to 100 KB, 350 to 500 pixels</strong>, with <strong>three signatures one below the other</strong> in a single image.',
  rows: [
    ['Photo', 'Face covers about 75% of the picture', '20 to 200 KB', 'JPG, named “photo”'],
    ['Signature', '350 to 500 pixels, three signatures', '20 to 100 KB', 'JPG, named “signature”'],
    ['Live photo', 'Webcam, or phone through a QR code', 'No file to upload', '—'],
  ],
  body: `<h2>How to make the triple signature</h2>
<ol>
<li>Take plain white paper with no lines. Use a <strong>black</strong> pen.</li>
<li>Sign three times, one below the other, with a clear gap between them.</li>
<li>Photograph or scan all three together, straight, in good light.</li>
<li>Crop to the three signatures and set the size, for example 400 × 500 pixels, so that both sides stay between 350 and 500.</li>
</ol>
<p>UPSC says the image must contain exactly three signatures, and that files which do not meet the specification will be rejected.</p>
<h2>The step most people miss: the photo match</h2>
<p>UPSC takes a live photo during the application and compares it with the passport photo you uploaded. If the two do not match, the form does not let you go ahead. So upload a recent photo that looks like you do today: same beard, similar hair, glasses if you normally wear them.</p>
<h2>Photo rules</h2>
<ul>
<li>Plain white background, no shadow on the face or behind it.</li>
<li>Head in the centre, both ears visible, eyes open and looking at the camera.</li>
<li>No uniform and no dark glasses. Avoid glare on spectacles.</li>
<li>Do not sign on the photo.</li>
</ul>`,
  app: [['Photo', '413', '531', '20', '200'], ['Triple signature', '400', '500', '20', '100']],
  faq: [
    ['Why does UPSC ask for three signatures?', 'The instructions do not give a reason. They only say that the image must hold exactly three signatures, one below the other, on plain white paper in black ink.'],
    ['What is the UPSC photo size in KB?', '20 KB to 200 KB in JPG. The face should cover at least 75% of the picture, on a plain white background.'],
    ['What happens if my live photo does not match?', 'The UPSC instructions say you will not be allowed to continue with the application. Use a recent passport photo and good light for the live one.'],
  ],
  hing: 'UPSC me ek nahi, teen signature chahiye: safed kagaz par kaale pen se, ek ke neeche ek, aur teeno ek hi photo me. File 20 se 100 KB. Photo 20 se 200 KB, safed background, aur chehra photo ka 75% hissa. Live photo bhi li jaati hai aur dono milai jaati hain, isliye photo naya hi lagana.',
  src: [['https://upsconline.nic.in/caf/assets/PDF/instruction-photo-signature-upload-upsc.pdf', 'UPSC: Instructions for uploading the photo and signature']],
},
{
  slug: 'railway-rrb-photo-signature-size', code: 'rrb', exam: 'Railway RRB',
  hub: ['Railway RRB (ALP, CEN 01/2026)', 'Live photo in the form', '30–49 KB, at least 140 × 60 px'],
  title: 'Railway RRB Signature Size 30–49 KB and Live Photo Rules',
  desc: 'RRB form signature size: JPG, 30 to 49 KB, at least 140 × 60 pixels, black ink, running handwriting. How the live photo works in CEN 01/2026 and why a 10–20 KB signature fails here.',
  h1: 'Railway RRB form: signature size and photo rules',
  short: '<strong>Signature: JPG, 30 to 49 KB, at least 140 × 60 pixels</strong>, black ink on white paper, in running handwriting. The photo is a <strong>live photo</strong> taken while you fill the form. A signature made for SSC or a bank (10 to 20 KB) is too small in KB for the railway form.',
  rows: [
    ['Photo', 'Taken live inside the form', 'No file to upload', '—'],
    ['Signature', 'At least 140 × 60 px, scanned at 100 DPI or more', '30 to 49 KB', 'JPG / JPEG'],
  ],
  body: `<h2>Signature rules</h2>
<ul>
<li>Black pen on white paper.</li>
<li>Running handwriting, letters joined. Capital or separate letters are not accepted.</li>
<li>The signature sits in the centre of a box 35 mm wide and 20 mm high.</li>
<li>Sign the same way each time. The notice expects it to match at the exam, document check and medical.</li>
</ul>
<h2>Why 30 to 49 KB catches people out</h2>
<p>Most signature tools aim for 10 to 20 KB, the range that banks and SSC use. The railway range starts at 30 KB. Making the file “smaller” is the wrong direction here: use more pixels, for example 700 × 400, which is the same shape as the 35 × 20 mm box, and set the minimum to 30 KB.</p>
<h2>Live photo</h2>
<ul>
<li>Do not point the camera at a printed photo or at another screen. The notice says such forms are rejected.</li>
<li>You can check the picture and take it again until you submit the form.</li>
</ul>`,
  app: [['Signature', '700', '400', '30', '49']],
  faq: [
    ['What is the RRB signature size in KB?', '30 KB to 49 KB in JPG, at least 140 × 60 pixels, as given in CEN 01/2026 for Assistant Loco Pilot.'],
    ['My signature is 15 KB. How do I make it 30 KB?', 'Start again from the original photo and save it with more pixels, for example 700 × 400, instead of enlarging the small file. A tool that accepts a minimum KB can then bring it into the 30 to 49 KB range.'],
    ['Can I sign in capital letters in the railway form?', 'No. The notice asks for running handwriting with joined letters, not block or capital letters.'],
  ],
  hing: 'Railway me signature 30 se 49 KB ka chahiye. SSC ya bank wala 10 se 20 KB ka signature yahan chhota pad jaata hai. Kaale pen se, safed kagaz par, jude hue akshar me sign karo. Photo form ke andar live li jaati hai, purani photo ki photo mat lena.',
  src: [['https://www.rrbchennai.gov.in/downloads/CEN%2001_2026%20english%20.pdf', 'RRB CEN 01/2026 (Assistant Loco Pilot), detailed notice']],
  checked: 'Lines of the official notice read through web search on ' + CHECKED + ' (see the source note below)',
  srcNote: 'The RRB websites were not opening normally for us on ' + CHECKED + ' (a security certificate error), so we read these lines of the notice through web search and not in the PDF itself. Compare them with your own CEN before you upload.',
},
{
  slug: 'ibps-photo-signature-size', code: 'ibps', exam: 'IBPS',
  hub: ['IBPS PO / MT 2026', '20–50 KB, 200 × 230 px, plus a live photo', '10–20 KB, 140 × 60 px'],
  title: 'IBPS Photo, Signature, Thumb and Declaration Size in KB',
  desc: 'IBPS form upload sizes: photo 20–50 KB (200 × 230 px), signature 10–20 KB (140 × 60 px), thumb impression 20–50 KB, handwritten declaration 50–100 KB with the exact text to write.',
  h1: 'IBPS form: photo, signature, thumb and declaration size',
  short: 'IBPS wants <strong>four images</strong>: <strong>photo 20 to 50 KB</strong> (200 × 230 px), <strong>signature 10 to 20 KB</strong> (140 × 60 px), <strong>left thumb impression 20 to 50 KB</strong> (240 × 240 px) and a <strong>handwritten declaration 50 to 100 KB</strong> (800 × 400 px). It also takes a live photo.',
  rows: [
    ['Photo', '200 × 230 px (4.5 × 3.5 cm)', '20 to 50 KB', 'JPG / JPEG'],
    ['Signature', '140 × 60 px', '10 to 20 KB', 'JPG / JPEG'],
    ['Left thumb impression', '240 × 240 px (3 × 3 cm at 200 DPI)', '20 to 50 KB', 'JPG / JPEG'],
    ['Handwritten declaration', '800 × 400 px (10 × 5 cm at 200 DPI)', '50 to 100 KB', 'JPG / JPEG'],
    ['Certificates', 'A4 page', 'Up to 500 KB', 'PDF'],
  ],
  body: `<h2>The handwritten declaration</h2>
<p>Write it yourself, in English, in black ink on white paper, and <strong>not in capital letters</strong>. The text is printed in the notification: it says that the information in your form is correct, true and valid, and that you will show the documents when asked. Copy it word for word from there. If someone else writes it, or it is in another language, IBPS treats the application as invalid.</p>
<h2>Thumb impression</h2>
<p>Use black or blue ink on white paper. If you have no left thumb you may use the right one, and the notification explains the order for other cases.</p>
<h2>Photo and signature</h2>
<ul>
<li>Recent colour photo, light background, preferably white. No cap or dark glasses. Religious headwear is allowed if the face is not covered.</li>
<li>Sign in black ink, not in capital letters. The signature at the exam must match the one you upload.</li>
<li>The live photo is taken by webcam, or by phone through a QR code.</li>
</ul>`,
  app: [['Photo', '200', '230', '20', '50'], ['Signature', '140', '60', '10', '20'], ['Thumb impression', '240', '240', '20', '50'], ['Declaration', '800', '400', '50', '100']],
  faq: [
    ['What is the IBPS declaration size?', '800 × 400 pixels, between 50 and 100 KB, in JPG. That is 10 × 5 cm at 200 DPI.'],
    ['Can I type the IBPS declaration?', 'No, it must be in your own handwriting and in English. The notification allows a typed text with a thumb impression only for candidates who cannot write.'],
    ['Can I sign in capital letters for IBPS?', 'No. The notification says the signature must not be in capital letters.'],
  ],
  hing: 'IBPS me chaar cheezein lagti hain: photo (20–50 KB), signature (10–20 KB), baayein anguthe ka nishaan (20–50 KB) aur haath se likha declaration (50–100 KB). Declaration khud English me likhna hai, capital letters me nahi. Kisi aur se likhwaya to form invalid ho sakta hai.',
  src: [['https://www.ibps.in/wp-content/uploads/Detailed-Notification_CRP-PO-XVI_Final_V1_30.06.2026.pdf', 'IBPS CRP PO/MT-XVI detailed notification (pages 36 to 38)']],
},
{
  slug: 'sbi-photo-signature-size', code: 'sbi', exam: 'SBI',
  hub: ['SBI Clerk (Junior Associate) 2026', '20–50 KB, 200 × 230 px, plus a live photo', '10–20 KB, 140 × 60 px'],
  title: 'SBI Clerk Photo Size 20–50 KB, Signature 10–20 KB (2026)',
  desc: 'SBI Junior Associate form upload sizes: photo 200 × 230 px and 20–50 KB, signature 140 × 60 px and 10–20 KB, thumb 20–50 KB, declaration 50–100 KB. From the official SBI advertisement.',
  h1: 'SBI Clerk form: photo and signature size',
  short: '<strong>Photo: 200 × 230 pixels, 20 to 50 KB.</strong> <strong>Signature: 140 × 60 pixels, 10 to 20 KB</strong>, black ink. SBI also asks for a left thumb impression (20 to 50 KB), a handwritten declaration (50 to 100 KB) and a live photo.',
  rows: [
    ['Photo', '200 × 230 px (4.5 × 3.5 cm)', '20 to 50 KB', 'JPG / JPEG'],
    ['Signature', '140 × 60 px', '10 to 20 KB', 'JPG / JPEG'],
    ['Left thumb impression', '240 × 240 px (3 × 3 cm at 200 DPI)', '20 to 50 KB', 'JPG / JPEG'],
    ['Handwritten declaration', '800 × 400 px (10 × 5 cm at 200 DPI)', '50 to 100 KB', 'JPG / JPEG'],
  ],
  body: `<h2>Keep the same photo safe</h2>
<p>SBI advises keeping about <strong>8 printed copies of the photo you upload</strong>, because later stages of the selection ask for them. Save the original file as well, not only the small 50 KB version. A 200 × 230 pixel photo is too small to print well.</p>
<h2>Photo rules</h2>
<ul>
<li>Recent colour photo against a light background, preferably white.</li>
<li>Look straight at the camera. No harsh shadow and no red-eye from the flash.</li>
<li>Glasses are fine if there is no reflection and the eyes are clear. No cap, hat or dark glasses.</li>
</ul>
<h2>Signature, thumb and declaration</h2>
<ul>
<li>Sign on white paper with a black pen. All of these must be yours and nobody else’s.</li>
<li>Thumb impression in black or blue ink. The right thumb is allowed if you have no left thumb.</li>
<li>Write the declaration in English, in black ink, on white paper.</li>
</ul>`,
  app: [['Photo', '200', '230', '20', '50'], ['Signature', '140', '60', '10', '20'], ['Thumb impression', '240', '240', '20', '50'], ['Declaration', '800', '400', '50', '100']],
  faq: [
    ['What is the SBI clerk photo size?', '200 × 230 pixels, between 20 and 50 KB, as given in the SBI Junior Associate advertisement of 2026.'],
    ['Is the SBI size the same as IBPS?', 'For these four images, yes: the SBI Junior Associate 2026 and IBPS PO 2026 notices give the same pixels and KB ranges. Other SBI posts can differ, so read the advertisement of your post.'],
    ['How many copies of the photo does SBI want me to keep?', 'The advertisement advises about 8 copies of the same photo that you upload.'],
  ],
  hing: 'SBI Clerk me photo 200 × 230 pixel aur 20 se 50 KB, signature 140 × 60 pixel aur 10 se 20 KB. Saath me anguthe ka nishaan aur haath se likha declaration bhi. Jo photo upload karo, uski 8 print copy sambhal kar rakhna, SBI khud ye salah deta hai.',
  src: [['https://sbi.bank.in/webfiles/uploads/files_2627/08/JA_2026_Detailed_Advt_Eng.pdf', 'SBI Junior Associate advertisement CRPD/CR/2026-27/17 (page 9)']],
},
{
  slug: 'neet-photo-signature-size', code: 'neet', exam: 'NEET UG',
  hub: ['NEET UG 2026', '10–200 KB, white background, plus a live photo', '10–100 KB'],
  title: 'NEET Photo Size 10–200 KB and Signature Size 10–100 KB',
  desc: 'NEET UG form photo, signature, finger and thumb impression and certificate sizes in KB, read in the NTA information bulletin. Many websites give the old 4–30 KB signature size.',
  h1: 'NEET UG form: photo and signature size',
  short: '<strong>Photo: JPG, 10 to 200 KB</strong>, white background, face about 80% of the picture with ears visible. <strong>Signature: JPG, 10 to 100 KB.</strong> Finger and thumb impressions of both hands: JPG, 10 to 200 KB. The form also takes a <strong>live photo</strong>. Certificates: PDF, 50 to 300 KB.',
  rows: [
    ['Passport-size photo', 'Face about 80% of the picture', '10 to 200 KB', 'JPG / JPEG'],
    ['Signature', 'No pixel size given', '10 to 100 KB', 'JPG / JPEG'],
    ['Finger and thumb impressions, both hands', 'No pixel size given', '10 to 200 KB', 'JPG / JPEG'],
    ['Live photo', 'Webcam, or phone through a QR code', 'No file to upload', '—'],
    ['Class 10, category and other certificates', 'No pixel size given', '50 to 300 KB', 'PDF'],
  ],
  body: `<h2>4 to 30 KB or 10 to 100 KB?</h2>
<p>Many websites still say that the NEET signature must be 4 to 30 KB. The <strong>2026 bulletin says 10 to 100 KB</strong>. A 6 KB signature made from an old guide falls below the present minimum.</p>
<h2>Photo rules</h2>
<ul>
<li>Recent photo. Colour or black and white are both accepted.</li>
<li>White background, no mask, ears visible.</li>
<li>The face should fill about 80% of the picture, so crop closer than for a normal passport photo.</li>
<li>The form also takes a live photo. If the computer has no camera, scan the QR code on the page and use the phone.</li>
</ul>
<h2>Certificates are PDF, not JPG</h2>
<p>Photo, signature and impressions go as JPG. The Class 10 certificate or marksheet, category certificate and address proof go as PDF between 50 and 300 KB. In SauAI you can photograph the page and turn it into a PDF on the phone. Check the size of the PDF before you upload it.</p>`,
  app: [['Photo', '413', '531', '20', '200'], ['Signature', '472', '236', '10', '100']],
  faq: [
    ['What is the NEET signature size in KB?', '10 KB to 100 KB in JPG, according to the NEET UG 2026 information bulletin.'],
    ['Does NEET accept a black and white photo?', 'Yes. The 2026 bulletin accepts colour or black and white, on a white background, with about 80% of the picture covered by the face.'],
    ['Are these sizes final for NEET 2027?', 'They are from the 2026 bulletin. Check the 2027 bulletin on neet.nta.nic.in when you fill the form, because NTA can change the sizes.'],
  ],
  hing: 'NEET 2026 ke bulletin me photo 10 se 200 KB aur signature 10 se 100 KB likha hai. Kai websites par abhi bhi purana 4 se 30 KB likha milta hai. Chehra photo ka 80% hissa ho, kaan dikhein, background safed ho. Form bharte waqt live photo bhi li jaati hai. Certificate PDF me lagte hain, 50 se 300 KB.',
  src: [['https://cdnbbsr.s3waas.gov.in/s37bc1ec1d9c3426357e69acd5bf320061/uploads/2026/02/202602231394640855.pdf', 'NTA: NEET (UG) 2026 information bulletin (page 16)']],
},
{
  slug: 'jee-main-photo-signature-size', code: 'jee', exam: 'JEE Main',
  hub: ['JEE Main 2027', '10–200 KB, white background, plus a live photo', '10–100 KB'],
  title: 'JEE Main 2027 Photo Size 10–200 KB, Signature 10–100 KB',
  desc: 'JEE Main 2027 form photo and signature size in KB, the live photo step, and PDF sizes for certificates, read in the NTA information bulletin for 2027.',
  h1: 'JEE Main 2027 form: photo and signature size',
  short: '<strong>Photo: JPG, 10 to 200 KB</strong>, in colour, white background, face about 80% with ears visible. <strong>Signature: JPG, 10 to 100 KB.</strong> The form also takes a <strong>live photo</strong> with your webcam or phone. Certificates: PDF, 50 to 300 KB.',
  rows: [
    ['Passport-size photo', 'Face about 80% of the picture', '10 to 200 KB', 'JPG / JPEG'],
    ['Signature', 'No pixel size given', '10 to 100 KB', 'JPG / JPEG'],
    ['Live photo', 'Webcam, or phone through a QR code', 'No file to upload', '—'],
    ['Class 10 certificate or marksheet, UDID', 'No pixel size given', '50 to 300 KB', 'PDF'],
  ],
  body: `<h2>Two photos, not one</h2>
<p>You upload a scanned passport photo <strong>and</strong> give a live photo while filling the form. If the computer has no camera, the page shows a QR code that opens the camera on your phone. For the live photo, stand against a white background in good light with no mask and both ears visible.</p>
<h2>Before you start the form</h2>
<ul>
<li>Colour photo only. JEE Main does not mention black and white, unlike NEET 2026.</li>
<li>Crop until the face is about 80% of the picture.</li>
<li>Sign on white paper, photograph it in daylight, and crop close to the ink.</li>
<li>Keep the Class 10 certificate ready as a PDF of 50 to 300 KB.</li>
</ul>
<h2>The photo on Aadhaar</h2>
<p>NTA advises updating the Aadhaar card with a recent photo and correct details, because it may verify both. If your Aadhaar photo is from childhood, start that early.</p>`,
  app: [['Photo', '413', '531', '20', '200'], ['Signature', '472', '236', '10', '100']],
  faq: [
    ['What is the JEE Main 2027 photo size?', '10 KB to 200 KB in JPG, in colour, on a white background, with about 80% of the picture covered by the face including the ears.'],
    ['Do I need a webcam for the JEE Main form?', 'No. If your device has no webcam, the form shows a QR code and you can take the live photo with a phone.'],
    ['What size should the Class 10 marksheet be?', 'A PDF between 50 KB and 300 KB, according to the JEE Main 2027 bulletin.'],
  ],
  hing: 'JEE Main 2027 me do photo lagti hain: ek scan ki hui passport photo (10 se 200 KB) aur ek live photo jo form bharte waqt camera se li jaati hai. Computer me camera na ho to QR code scan karke phone se le sakte ho. Signature 10 se 100 KB, marksheet PDF me 50 se 300 KB.',
  src: [['https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/202610241890224107.pdf', 'NTA: JEE (Main) 2027 information bulletin (pages 8 and 9)']],
},
{
  slug: 'cuet-photo-signature-size', code: 'cuet', exam: 'CUET UG',
  hub: ['CUET UG 2026', '10–200 KB, white background, plus a live photo', '10–50 KB'],
  title: 'CUET Photo Size 10–200 KB and Signature Size 10–50 KB',
  desc: 'CUET UG form photo and signature size in KB, live photo rules and ID proof size, read in the NTA CUET UG 2026 bulletin. The signature limit is 50 KB, not 100 KB as in JEE and NEET.',
  h1: 'CUET UG form: photo and signature size',
  short: '<strong>Photo: JPG, 10 to 200 KB</strong>, in colour, white background, face about 80% with ears visible. <strong>Signature: JPG, 10 to 50 KB</strong>, which is half the limit of JEE Main and NEET. The form also takes a live photo.',
  rows: [
    ['Passport-size photo', 'Face about 80% of the picture', '10 to 200 KB', 'JPG / JPEG'],
    ['Signature', 'No pixel size given', '10 to 50 KB', 'JPG / JPEG'],
    ['Live photo', 'Webcam, or phone through a QR code', 'No file to upload', '—'],
    ['ID proof (if you do not verify by Aadhaar or DigiLocker)', 'Clearly legible', '10 to 200 KB', 'JPG / JPEG'],
    ['Disability / UDID certificate', 'Clearly legible', '50 to 300 KB', 'PDF'],
  ],
  body: `<h2>Reusing your JEE or NEET files</h2>
<p>All three exams are run by NTA and the photo rule is the same, so one good photo works for all of them. The signature is where it goes wrong. JEE Main 2027 and NEET 2026 allow up to 100 KB, but CUET 2026 stops at <strong>50 KB</strong>. A signature between 10 and 50 KB is safe in all three.</p>
<h2>Live photo</h2>
<ul>
<li>Light background, proper light, no mask.</li>
<li>About 80% of the face visible, including the ears.</li>
<li>No webcam? Scan the QR code on the page and use the phone.</li>
</ul>
<h2>ID proof is a JPG here</h2>
<p>Candidates who verify by Aadhaar or DigiLocker do not need it. Everyone else uploads an ID proof as JPG of 10 to 200 KB. Do not send a PDF for this one.</p>`,
  app: [['Photo', '413', '531', '20', '200'], ['Signature', '472', '236', '10', '50']],
  faq: [
    ['What is the CUET signature size in KB?', '10 KB to 50 KB in JPG, according to the CUET UG 2026 information bulletin.'],
    ['Can I use the same photo for CUET, JEE Main and NEET?', 'Yes, if it is recent, in colour, on a white background, about 80% face, and between 10 and 200 KB. Keep the signature under 50 KB so that it fits CUET as well.'],
    ['Are these sizes final for CUET 2027?', 'They are from the 2026 bulletin. Check the 2027 bulletin on the NTA CUET website when you fill the form.'],
  ],
  hing: 'CUET me photo 10 se 200 KB, par signature sirf 10 se 50 KB. JEE aur NEET me signature 100 KB tak chalta hai, isliye wahi file CUET me lagane par atak sakti hai. Signature 50 KB se kam rakho to teeno me chalega.',
  src: [
    ['https://cdnbbsr.s3waas.gov.in/s3d1a21da7bca4abff8b0b61b87597de73/uploads/2026/01/202601031633478370.pdf', 'NTA: CUET (UG) 2026 information bulletin'],
  ],
},
{
  slug: 'ctet-photo-signature-size', code: 'ctet', exam: 'CTET',
  hub: ['CTET September 2026', '10–100 KB, 3.5 × 4.5 cm', '3–30 KB, 3.5 × 1.5 cm'],
  title: 'CTET Photo Size 10–100 KB and Signature Size 3–30 KB',
  desc: 'CTET form photo size 10–100 KB (3.5 × 4.5 cm) and signature size 3–30 KB (3.5 × 1.5 cm) with pixels at 300 DPI, read in the CBSE information bulletin for September 2026.',
  h1: 'CTET form: photo and signature size',
  short: '<strong>Photo: JPG, 10 to 100 KB, 3.5 cm wide × 4.5 cm high</strong> (413 × 531 pixels at 300 DPI). <strong>Signature: JPG, 3 to 30 KB, 3.5 cm wide × 1.5 cm high</strong> (413 × 177 pixels at 300 DPI).',
  rows: [
    ['Photo', '3.5 × 4.5 cm (413 × 531 px at 300 DPI)', '10 to 100 KB', 'JPG / JPEG'],
    ['Signature', '3.5 × 1.5 cm (413 × 177 px at 300 DPI)', '3 to 30 KB', 'JPG / JPEG'],
  ],
  body: `<h2>Width first, then height</h2>
<p>CTET gives the photo as 3.5 cm wide and 4.5 cm high, the normal upright passport shape. IBPS and SBI print the same photo as “4.5 × 3.5 cm”, which makes some people save it sideways. Whatever the order in the notice, the photo is upright and the signature is wide.</p>
<h2>Use a recent photo</h2>
<p>The bulletin says the uploaded photo will be matched with the person who comes to the exam centre. An old school photo can cause trouble at the gate.</p>
<h2>The signature is a small file</h2>
<ul>
<li>The upper limit is 30 KB. A signature made for JEE or NEET can be up to 100 KB and will not fit.</li>
<li>A signature of 10 to 20 KB made for a bank form fits the KB range, but its shape is different. Crop it again to 3.5 × 1.5 cm.</li>
<li>Sign on plain white paper and crop close to the ink, so the strokes stay readable at this size.</li>
</ul>`,
  app: [['Photo', '413', '531', '10', '100'], ['Signature', '413', '177', '3', '30']],
  faq: [
    ['What is the CTET photo size in pixels?', 'The bulletin gives centimetres: 3.5 × 4.5 cm. At 300 DPI that is 413 × 531 pixels. The file must be 10 to 100 KB.'],
    ['What is the CTET signature size in KB?', '3 KB to 30 KB in JPG, 3.5 cm long and 1.5 cm high.'],
    ['Does CTET take a live photo?', 'The September 2026 bulletin asks for a scanned photo and a scanned signature. We found no live photo step in it.'],
  ],
  hing: 'CTET me photo 10 se 100 KB, 3.5 × 4.5 cm (khadi photo). Signature 3 se 30 KB, 3.5 × 1.5 cm (lamba aur patla). Photo naya lagana, kyunki exam centre par usi se milaan hota hai.',
  src: [['https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2026/05/202605111250310617.pdf', 'CBSE: CTET September 2026 information bulletin']],
},
];

const strip = s => s.replace(/<[^>]+>/g, '');
const css = `<style>
.scroll{overflow-x:auto;}
table{width:100%; border-collapse:collapse; margin:14px 0; font-size:14.5px;}
th,td{text-align:left; padding:10px 12px; border-bottom:1px solid var(--stroke); color:var(--text2); vertical-align:top;}
th{color:var(--text);}
.cta{display:inline-block; margin:6px 0 4px; padding:14px 26px; border-radius:999px;
  background:linear-gradient(135deg,#7C5CFF,#00D4FF); color:#0A0A14;
  font-weight:800; font-size:15px; text-decoration:none;}
.note{font-size:13px; color:var(--text2); margin-top:8px;}
.crumb{font-size:13px; margin:14px 0 0; color:var(--text2);}
</style>`;
const HUB = 'exam-photo-signature-size';

function head(p, crumbs, faq) {
  const url = `https://sauai.in/${p.slug}.html`;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: c[1] })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', dateModified: ISO, mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="article">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
${css}
${ld.map(x => `<script type="application/ld+json">\n${JSON.stringify(x)}\n</script>`).join('\n')}
<script src="/app-banner.js" defer></script>
</head>
<body><div class="wrap">
<a class="brand" href="index.html">SauAI</a>
`;
}
const foot = `
<div class="footer">
<a href="index.html">Home</a><a href="${HUB}.html">All exam sizes</a><a href="photo-signature-resize.html">Photo Resize Guide</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a>
<p>SauAI is a private app by SauAI Labs. It is not connected to any exam board or government department. Sizes can change, so the notice of your own form is always final.</p>
<p>© 2026 SauAI Labs · help@sauai.in</p>
</div>

</div></body></html>
`;
const table = (h, rows) => `<div class="scroll"><table>
<tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>
${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('\n')}
</table></div>`;
const faqHtml = faq => `<h2>Questions people ask</h2>\n` + faq.map(([q, a]) => `<h3>${q}</h3>\n<p>${a}</p>`).join('\n');

function examPage(p) {
  const others = pages.filter(x => x !== p).map(x => `<a href="${x.slug}.html">${x.exam}</a>`).join(' · ');
  return head(p, [['SauAI', 'https://sauai.in/'], ['Exam photo and signature sizes', `https://sauai.in/${HUB}.html`], [p.exam, `https://sauai.in/${p.slug}.html`]], p.faq)
+ `<p class="crumb"><a href="${HUB}.html">Exam photo and signature sizes</a> › ${p.exam}</p>

<h1>${p.h1}</h1>
<p class="updated">${p.checked || `Checked in the official notice on ${CHECKED}`}</p>

<p><strong>Short answer:</strong> ${p.short}</p>

<h2>All sizes in one table</h2>
${table(['File', 'Size', 'KB range', 'Format'], p.rows)}

${p.body}

<h2>Make the file on an Android phone</h2>
<ol>
<li>Open <strong>Form Photo Resize</strong> in SauAI and choose the photo.</li>
<li>Choose your own size and type these numbers:</li>
</ol>
${table(['File', 'Width px', 'Height px', 'Min KB', 'Max KB'], p.app)}
<p>Check the preview and save. The resizing happens on the phone, so the photo is not uploaded anywhere. It uses no credits. A short ad plays before you save.</p>
<a class="cta" href="${PLAY(p.code)}">Get SauAI on Google Play</a>
<p class="note">On a computer, or without any app? The steps are in our <a href="photo-signature-resize.html">photo resize guide</a>.</p>

<h2>Hinglish me</h2>
<p>${p.hing}</p>

${faqHtml(p.faq)}

<h2>Official source</h2>
<ul>
${p.src.map(([u, t]) => `<li>${link(u, t)}</li>`).join('\n')}
</ul>
${p.srcNote ? `<p class="note">${p.srcNote}</p>\n` : ''}
<h2>Other exams</h2>
<p>${others}</p>
` + foot;
}

function hubPage() {
  const p = {
    slug: HUB,
    title: 'Exam Form Photo and Signature Size List (KB, cm, Pixels)',
    desc: 'Photo and signature size for SSC, UPSC, Railway RRB, IBPS, SBI, NEET, JEE Main, CUET and CTET forms in one table, with a link to the official source of each.',
  };
  const faq = [
    ['Which signature size works for most exam forms?', 'There is no single size. 10 to 20 KB fits SSC, IBPS, SBI, NEET, JEE Main, CUET and CTET by KB, but the shape differs. Railway needs 30 to 49 KB, and UPSC needs three signatures in one image of 20 to 100 KB.'],
    ['Why do websites give different sizes for the same exam?', 'Exam boards change the sizes and old articles stay online. Each page here names the official notice and the date we checked it.'],
    ['Which exams take a live photo?', 'SSC and Railway take only a live photo. UPSC, IBPS, SBI, NEET, JEE Main and CUET take a live photo as well as an uploaded one. We found no live photo step in the CTET bulletin.'],
  ];
  return head(p, [['SauAI', 'https://sauai.in/'], ['Exam photo and signature sizes', `https://sauai.in/${HUB}.html`]], faq)
+ `
<h1>Photo and signature size for exam forms</h1>
<p class="updated">9 exams · Checked on ${CHECKED}</p>

<p><strong>Short answer:</strong> there is no common size. A signature that passes in SSC (10 to 20 KB) fails in the Railway form (30 to 49 KB), and UPSC wants three signatures in one image. Find your exam below and open its page for the exact pixels and the source.</p>

<h2>Size list</h2>
${table(['Exam', 'Photo', 'Signature'], pages.map(x => [`<a href="${x.slug}.html">${x.hub[0]}</a>`, x.hub[1], x.hub[2]]))}
<p class="note">We read these in the official notice PDFs. The one exception is Railway: the RRB websites were not opening, so its figures come from web search extracts of the notice.</p>

<h2>Three things that change from form to form</h2>
<ul>
<li><strong>Live photo.</strong> SSC and Railway do not take a photo file at all. UPSC, IBPS, SBI, NEET, JEE Main and CUET take a live photo in addition to the file.</li>
<li><strong>Minimum KB.</strong> Every range has a lower end. A file that is too small is rejected just like one that is too big.</li>
<li><strong>Shape.</strong> A signature of 140 × 60 pixels and one of 3.5 × 1.5 cm do not have the same shape. Crop again for each form instead of stretching the old file.</li>
</ul>

<h2>One photo session for all forms</h2>
<ol>
<li>Stand near a window against a white wall and have someone take the photo at eye level. Take one closer and one a little wider.</li>
<li>Sign on plain white paper with a black pen: once normally, and three times one below the other for UPSC.</li>
<li>Keep these originals in one folder. Make each form’s file from the original, never from an already reduced file.</li>
</ol>
<a class="cta" href="${PLAY('hub')}">Resize in SauAI (Android)</a>
<p class="note">Type any width, height, minimum KB and maximum KB. It works on the phone without uploading the photo. A short ad plays before you save. For a computer, see the <a href="photo-signature-resize.html">photo resize guide</a>.</p>

<h2>Hinglish me</h2>
<p>Har form ka size alag hota hai. SSC me signature 10 se 20 KB, Railway me 30 se 49 KB, aur UPSC me teen signature ek hi photo me. Upar table me apna exam dhoondho aur uska page kholo, wahan poora size aur sarkari notification ka link hai.</p>

${faqHtml(faq)}
` + foot;
}

// ---- checks: a page that breaks one of these is not written ----
const bad = [];
const out = [[HUB, hubPage()], ...pages.map(p => [p.slug, examPage(p)])];
for (const p of [...pages, { slug: HUB, title: (out[0][1].match(/<title>(.*?)</) || [])[1], desc: (out[0][1].match(/name="description" content="(.*?)"/) || [])[1] }]) {
  if (p.title.length > 62) bad.push(`${p.slug}: title ${p.title.length}`);
  if (p.desc.length > 200 || p.desc.length < 90) bad.push(`${p.slug}: desc ${p.desc.length}`);
  if (/"/.test(p.title + p.desc)) bad.push(`${p.slug}: quote in meta`);
}
for (const [slug, html] of out) {
  for (const m of html.matchAll(/<script type="application\/ld\+json">\n(.*?)\n<\/script>/gs)) JSON.parse(m[1]);
  for (const t of ['ul', 'ol', 'li', 'p', 'table', 'tr', 'h2', 'h3', 'strong', 'div', 'a'])
    if ((html.match(new RegExp(`<${t}[ >]`, 'g')) || []).length !== (html.match(new RegExp(`</${t}>`, 'g')) || []).length) bad.push(`${slug}: <${t}> not balanced`);
  if (/undefined|Pvt|\bfree\b/i.test(strip(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '')))) bad.push(`${slug}: banned word`);
}
for (const p of pages) for (const [f, w, h, lo, hi] of p.app)
  if (!(+w >= 16 && +h >= 16 && +w <= 4000 && +h <= 4000 && +lo < +hi)) bad.push(`${p.slug}: app numbers ${f}`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }

let n = 0;
for (const [slug, html] of out) { fs.writeFileSync(path.join(ROOT, slug + '.html'), html); n++; }

// sitemap, llms.txt and home card: add once, leave everything else alone
const sm = path.join(ROOT, 'sitemap.xml'); let s = fs.readFileSync(sm, 'utf8');
for (const [slug] of out) if (!s.includes(`/${slug}.html<`)) s = s.replace('</urlset>', `  <url><loc>https://sauai.in/${slug}.html</loc><lastmod>${ISO}</lastmod></url>\n</urlset>`);
fs.writeFileSync(sm, s);
const lf = path.join(ROOT, 'llms.txt'); let l = fs.readFileSync(lf, 'utf8');
if (!l.includes(HUB)) {
  l = l.replace('\n## Other apps by SauAI Labs', `\n## Exam form photo and signature sizes (from official notices, checked ${CHECKED}; Railway through web search extracts)\n- [All exams in one table](https://sauai.in/${HUB}.html)\n${pages.map(p => `- [${p.exam}](https://sauai.in/${p.slug}.html): photo ${p.hub[1]}; signature ${p.hub[2]}.`).join('\n')}\n\n## Other apps by SauAI Labs`);
  fs.writeFileSync(lf, l);
}
const ix = path.join(ROOT, 'index.html'); let i = fs.readFileSync(ix, 'utf8');
if (!i.includes(HUB)) {
  i = i.replace(/<div class="guides">\r?\n/, `<div class="guides">\n  <a class="guide" href="${HUB}.html">\n    <b>Photo and Signature Size for Exam Forms</b>\n    <span>SSC, UPSC, Railway, IBPS, SBI, NEET, JEE Main, CUET and CTET in one table, with the official source of each.</span>\n  </a>\n`);
  fs.writeFileSync(ix, i);
}
const rz = path.join(ROOT, 'photo-signature-resize.html'); let r = fs.readFileSync(rz, 'utf8');
if (!r.includes(HUB)) {
  r = r.replace('because the numbers can change from one year to the next.</p>', `because the numbers can change from one year to the next. For SSC, UPSC, Railway, IBPS, SBI, NEET, JEE Main, CUET and CTET we checked them: see the <a href="${HUB}.html">exam size list</a>.</p>`);
  fs.writeFileSync(rz, r);
}
console.log(n + ' pages written; home ' + i.includes(HUB) + ', guide ' + r.includes(HUB) + ', llms ' + l.includes(HUB) + ', sitemap urls ' + (s.match(/<loc>/g) || []).length);
