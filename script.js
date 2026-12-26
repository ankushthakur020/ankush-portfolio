
var EMAIL="thakurankush020@gmail.com";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var finePointer=window.matchMedia("(hover:hover) and (pointer:fine)").matches;

/* ---------- project data ---------- */
var PROJECTS=[
{id:"wellquest",cats:["uiux","apps"],badge:"Langara capstone",thumb:"t-mid",mock:"phone",real:true,gallery:true,
 context:"Fitness & nutrition app · Langara capstone, UI/UX role",
 title:"WellQuest — connecting customers with nutritional coaches",
 outcome:"Capstone team project (8 people; my role: UI/UX) — a fitness/nutrition app that connects customers with nutritional coaches, designed white-label for fitness centres.",
 tags:["UI/UX","Capstone","Team project"],role:"UI/UX designer (8-person team)",type:"Langara capstone",focus:"Customer + coach experience",status:"Capstone team project",
 key:"Logging calories is slow and generic. WellQuest pairs scan-and-log tracking with a real coach who personalises the plan.",
 problem:"From our capstone proposal: fitness enthusiasts struggle to log calories and track nutrition — it is time-consuming and lacks personalisation, and existing gym apps often lack personalised management features. Fitness centres also need a way to support customers between visits, not just inside the gym.",
 oldTitle:"Generic calorie counters",
 oldAnno:["Manual logging is slow, so people stop","No coach in the loop — plans stay generic","Gym apps rarely personalise management"],
 newTitle:"Coach-connected nutrition",
 newAnno:["Scan or log food to track calories faster","Ask Welly AI helps with nutrition plans","Coach appointments + real-time progress tracking"],
 challenges:[
  ["Two users, one app","Customers and nutritional coaches need different homes, flows and colours — chosen at \u2018Choose your side\u2019 onboarding."],
  ["Fast, personal logging","Calorie tracking fails when it is slow or generic; scanning, AI help and a coach plan have to work together."],
  ["White-label for gyms","The product is sold to fitness centres (standard + premium by coach/team size), so branding and roles had to flex."]],
 solution:["<b>Customer dashboard:</b> caloric overview ring (2,500 kcal remaining), daily goal, water/steps targets, coach appointment and breakfast/lunch/dinner logging in one glance.","<b>Ask Welly + scan/log food:</b> an AI nutrition-plan assistant plus scan-a-meal/barcode logging to cut the time cost of tracking.","<b>Coach side:</b> coaches manage their customers, create personalised nutrition plans, hold appointments and track client progress in real time."],
 next:"Future features in the proposal: Welly inside chat, barcode text-label scanning, and sharing progress to social media."},
{id:"loanease",cats:["uiux","websites"],badge:"Team project",thumb:"t-soft",mock:"browser",real:true,gallery:true,
 context:"Student finance platform · Team design project",
 title:"LoanEase — Finance Your Future Easily",
 outcome:"A web platform that streamlines searching and applying for Canadian student loans and scholarships — \u2018Discover, Apply and Ease your Budget\u2019.",
 tags:["UI/UX","Web platform","Team project"],role:"UI/UX design (team project)",type:"Team design project",focus:"Loans, scholarships & budgeting",status:"Team design project",
 key:"Students don\u2019t just need a loan list. They need to find, compare, apply — and then manage the money.",
 problem:"Finding student financial aid in Canada means scattered loan and scholarship listings, hard comparisons, and no help tracking the budget afterwards. LoanEase was designed to streamline the search and application process so students can find, compare and apply for financial aid, track their budget, and make informed education-finance decisions.",
 oldTitle:"Scattered aid hunting",
 oldAnno:["Loans and scholarships live in separate places","Comparing options means juggling tabs and PDFs","Nothing helps manage the budget after applying"],
 newTitle:"Discover → apply → budget",
 newAnno:["Loans + scholarships listings in one platform","Dashboard with budget pockets, goals and credit score","Advice, latest news and FAQ built in"],
 challenges:[
  ["Find and compare","Aid options must be filterable and comparable, or students default to the first result they see."],
  ["Apply without confusion","The flow had to stay legible: look for the loan or scholarship that suits you, get all the information, fill the application letter."],
  ["Life after the loan","Payments, interest and budgets continue after approval — the dashboard had to carry that ongoing job."]],
 solution:["<b>Main dashboard:</b> payment reminder, interest rate / credit score / savings / paid stat cards, and an interest calculator with progress donut.","<b>My Budget:</b> pockets (Materials, Projects, xmas Shop), loan goals and an expenses table across income, housing, lifestyle and transportation.","<b>Listings + guidance:</b> loans and scholarships listings, advice articles, latest news and FAQ — with mobile versions of the core screens."],
 next:"Design annotations document the rationale for landing, about, login, sign-up and dashboard — the next step would be testing the comparison flow with real students."},
{id:"styleconnect",cats:["uiux","apps"],badge:"Integrated project",thumb:"t-dark",mock:"phone",
 context:"Beauty & wellness booking · Integrated project",
 title:"StyleConnect — Unleash your Styles at Home",
 outcome:"A booking marketplace connecting beauty, grooming and wellness professionals with clients in BC — at home, or at the professional\u2019s place.",
 tags:["UI/UX","Marketplace","Booking"],role:"UI/UX design (integrated project)",type:"Integrated project",focus:"Booking flow + pro onboarding",status:"Integrated design project",
 key:"Beauty and wellness, brought to your doorstep — choose the place, pick date and time, confirm.",
 problem:"Booking beauty, grooming and wellness services usually means phone calls, unclear prices and no sense of who is coming to your home. StyleConnect was designed to bring those services to the client\u2019s doorstep across British Columbia, with quality, convenience and transparency — while giving professionals freedom to manage their schedule and bookings.",
 oldTitle:"Phone-tag booking",
 oldAnno:["Prices and availability hidden until you call","No profiles, ratings or reviews to trust","Professionals juggle bookings by hand"],
 newTitle:"Book in three steps",
 newAnno:["Choose preferred place: home or professional\u2019s","Select date and time, then confirm appointment","Ratings and reviews from both parties"],
 challenges:[
  ["Trust at the doorstep","Inviting a professional home needs profiles, galleries, prices and ratings before booking."],
  ["Two-sided design","Clients book; professionals onboard with services, prices and schedule — both flows had to be designed."],
  ["Web + mobile parity","Home, services, search, booking, profile and schedule exist on mobile (390) and web (1440)."]],
 solution:["<b>Client flow:</b> discover services (makeup artist, hair specialist, therapist), open a professional\u2019s profile, choose place, date and time, pay and confirm.","<b>Professional onboarding:</b> profile gallery and description (up to 6 images), prices per service, address, and a 3–5 day review process.","<b>Schedule + ratings:</b> upcoming / past / cancelled bookings, with both-parties rating (0–5 stars, camera upload and comments)."],
 next:"A design system page backs the mockups; next would be testing the booking confirmation and professional onboarding steps with first-time users."},
{id:"brunchwood",cats:["websites","uiux"],badge:"Landing page design",thumb:"t-soft",mock:"browser",
 context:"Café landing page · Web design",
 title:"Brunchwood — Where Brunch Feels Like Home",
 outcome:"A warm café landing-page design — signature dishes, the craft behind the brunch, a testimonial and a community newsletter — in desktop and mobile versions.",
 tags:["Web design","Landing page","Figma"],role:"Web / UI design",type:"Landing-page design",focus:"Story-led café page",status:"Design project — desktop + mobile",
 key:"Brunch made fresh, just for you — the page sells the feeling first, then the pancakes.",
 problem:"A café landing page has seconds to feel like somewhere you want to sit. Brunchwood\u2019s design leads with warmth — \u2018Where Brunch Feels Like Home\u2019 — then earns the visit with signature dishes, how the brunch is crafted, and a reason to join the community list.",
 oldTitle:"Generic café template",
 oldAnno:["Stock hero, no story, no signature dish","Menu dumped without appetite or hierarchy","No reason to return or sign up"],
 newTitle:"Story-led landing page",
 newAnno:["Hero promise: brunch that feels like home","Signature dishes + craft process sections","Testimonial and newsletter community"],
 challenges:[
  ["Appetite in one screen","Bold flavours and cozy comfort had to read instantly, with artisanal coffee in the frame."],
  ["Desktop to mobile","The same story reflows from a 1440 desktop page to a 376 mobile page without losing warmth."],
  ["Light, warm palette","A dedicated light colour palette keeps the page fresh and homey, never heavy."]],
 solution:["<b>Signature dishes:</b> pancakes with maple syrup lead a section on bold flavours, fresh ingredients and cozy comfort.","<b>How we craft it:</b> fresh &amp; locally sourced ingredients, handmade with care, served with warmth and artisanal coffee.","<b>Community:</b> a guest testimonial plus \u2018Join the Brunchwood Community\u2019 newsletter for exclusive deals and brunch specials."],
 next:"Next would be a menu page and online ordering/reservation flow in the same light palette."},
{id:"caat",cats:["uiux","apps"],badge:"UX flow design",thumb:"t-mid",mock:"phone",real:true,gallery:true,mockTitle:"CAAT",mockSub:"Apply for a service, step by step.",mockCta:"Start application",mockUrl:"caat.example",
 context:"Government service application · Mobile UX flow",
 title:"CAAT — applying for a service, step by step",
 outcome:"A mobile application flow for a government-style service: select a service, fill your information, upload documents with a clear checklist, submit, then track status until approval.",
 tags:["UX flow","Mobile","Figma"],role:"UI/UX design",type:"Service application flow",focus:"Clear steps, no confusion",status:"Figma design + prototype",
 key:"Government forms confuse people. CAAT breaks one long application into five calm steps with a checklist at every stage.",
 problem:"Applying for an official service usually means one long, intimidating form with unclear document requirements. People drop off, upload the wrong files, or never learn what happened after submitting.",
 oldTitle:"One long official form",
 oldAnno:["Everything asked at once, no progress shown","Document rules hidden until upload fails","No way to track what happens next"],
 newTitle:"Five calm steps",
 newAnno:["Select service, then fill information in sections","Upload checklist shows file types and size limits up front","Status tracking: reviewed, approved, on the way"],
 challenges:[
  ["Sensitive information, calmly","Personal and immigration details need clear labels and a sense of progress, not a wall of fields."],
  ["Documents without failure","The checklist states JPG/PNG/PDF/ZIP and the 5MB limit before upload, so files are right the first time."],
  ["After submit matters","Submitted is not the end — status screens show reviewed, approved and on the way, so applicants stop guessing."]],
 solution:["<b>Step flow:</b> select service, fill information, upload documents, submit, track status — one job per screen.","<b>Checklist uploads:</b> required documents listed with accepted formats and size limits.","<b>Status timeline:</b> reviewed, approved, on the way, success — the applicant always knows where things stand."],
 next:"Next would be testing the flow with first-time applicants and adding save-and-resume for long applications."},
{id:"tallyaisle",cats:["apps","uiux"],badge:"App concept",thumb:"t-dark",mock:"phone",
 context:"Small-store inventory · Product design concept",
 title:"TallyAisle — counting stock from a photo, not a clipboard",
 outcome:"A concept that turns shelf photos into reviewable counts, so small-store staff stop re-counting the same aisle twice.",
 tags:["UI/UX","Mobile app","Concept"],role:"Product design (concept)",type:"Self-initiated concept",focus:"Photo → count → review flow",status:"Concept — not shipped",
 key:"The count is never the hard part. Trusting the count is.",
 problem:"In small convenience and grocery stores, stock counts still happen on paper or from memory at closing time. Counts get interrupted by customers, numbers get grouped wrong, and nobody can tell later which shelf a number came from — so the count gets done again, or not trusted at all.",
 oldTitle:"Paper tally at closing time",
 oldAnno:["No photo evidence — a number with no source","Interruptions erase where you left off","Grouped items (by value/size) get mixed into one line"],
 newTitle:"Photo-first count with review",
 newAnno:["Every count is tied to the photo it came from","Pause and resume per shelf, nothing is lost","Items grouped clearly, totals shown per group"],
 challenges:[
  ["Interruptions kill counts","A customer walks in mid-aisle and the mental count resets. The flow has to survive being put down."],
  ["No audit trail","A handwritten total can't be checked. Managers either trust it blindly or recount everything."],
  ["Grouping confusion","Similar items at different values get lumped together, which quietly breaks reorder decisions."]],
 solution:["<b>Snap, then confirm:</b> take a shelf photo, review the grouped count, adjust with big tap targets — designed for one hand, standing up.","<b>Per-photo batches:</b> each photo keeps its own count separate until the user chooses to combine totals, mirroring how staff actually work through a store.","<b>Review before save:</b> a final screen shows groups and totals side by side with the photo, so errors are caught while the shelf is still in front of you."],
 next:"Next step would be testing the review screen with real store staff during an actual close, and checking how the flow handles damaged packaging and mixed shelves."},
{id:"freshfades",cats:["websites"],badge:"Sample website",thumb:"t-lime",mock:"browser",mockTitle:"Fresh Fades Barbershop",mockSub:"Sharp cuts. Walk-ins welcome — call for pricing.",mockCta:"Book a chair",mockUrl:"freshfades.example",
 context:"Barbershop website · Sample concept",
 title:"Fresh Fades — a barbershop site that fills chairs, not just pages",
 outcome:"A sample one-page site where services, location and booking are answerable in under ten seconds on a phone — call for pricing, no invented prices.",
 tags:["Web design","Front-end","Sample"],role:"Design + front-end",type:"Sample concept site",focus:"Mobile booking flow",status:"Sample — not a live client",
 key:"Nobody reads a barbershop website. They check services, distance, and whether they can get in today.",
 problem:"Most small barbershop sites bury the three things visitors came for — services and how pricing works, where the shop is, and how to book — under stock photos and long welcome text. On a phone, that means the visitor leaves and calls the next shop in the search results.",
 oldTitle:"Typical template site",
 oldAnno:["Pricing unclear, with no obvious way to confirm it","Booking is a phone number in tiny footer text","Hero photo says nothing about location or hours"],
 newTitle:"Answer-first one-pager",
 newAnno:["Services list is second, with a clear call-for-pricing action","Sticky Book button follows the thumb on mobile","Location + hours in the hero itself"],
 challenges:[
  ["Ten-second decisions","Visitors compare three shops in a minute. The page must answer services/place/booking instantly."],
  ["Thumb-first booking","Most traffic is mobile, often one-handed. Every action needs to sit in thumb reach."],
  ["Trust without reviews","A sample site can't invent testimonials — trust has to come from clarity and craft instead."]],
 solution:["<b>Hero that answers:</b> shop name, neighbourhood, hours and a Book button before any scrolling.","<b>Call-for-pricing, stated plainly:</b> services in a scannable list, pricing confirmed by phone — no invented numbers.","<b>Burgundy/ivory identity:</b> barbershop-sharp contrast that still looks premium, not loud."],
 next:"With a real shop, the next step is wiring the Book button to their actual booking tool and adding real photos of the chairs and barbers."},
{id:"leons",cats:["websites"],badge:"Sample website",thumb:"t-soft",mock:"browser",mockTitle:"Leon's Driving School",mockSub:"Pass your road test with calm, patient instruction.",mockCta:"See lesson packages",mockUrl:"leonsdriving.example",
 context:"Driving school website · Sample concept",
 title:"Leon's Driving School — making lesson packages easy to compare",
 outcome:"A sample site that turns confusing lesson bundles into a clear comparison a nervous new driver can actually choose from.",
 tags:["Web design","Front-end","Sample"],role:"Design + front-end",type:"Sample concept site",focus:"Package comparison",status:"Sample — not a live client",
 key:"New drivers aren't shopping for lessons. They're shopping for confidence.",
 problem:"Driving-school sites often list packages as walls of text with overlapping inclusions, so learners can't tell what they need for a Class 7 road test versus a refresher. Anxious first-time drivers give up and ask a friend instead — the site loses the enquiry it was built to get.",
 oldTitle:"Wall-of-text packages",
 oldAnno:["Every package sounds the same, differences invisible","Road-test car rental buried in fine print","No guidance on which package fits which licence stage"],
 newTitle:"Guided comparison",
 newAnno:["Packages compared row-by-row: lessons, car, mock test","'Which one is for me?' guidance by licence stage","One clear enquiry action per package"],
 challenges:[
  ["Anxious audience","Visitors are nervous about the test itself. Tone and clarity matter as much as price."],
  ["Similar packages","Bundles differ by small inclusions that decide value — those must be visible at a glance."],
  ["Two audiences","Teens and parents research together; the page must satisfy both in one read."]],
 solution:["<b>Comparison table first:</b> lessons, mock test, and test-day car shown as aligned rows, not paragraphs.","<b>Stage-based guidance:</b> 'Just got your L?' / 'Test booked?' paths that recommend a starting point.","<b>Calm visual tone:</b> generous spacing and plain language to lower the temperature."],
 next:"A real version would add instructor profiles, pickup areas, and an enquiry form that asks for licence stage up front."},
];


/* full case-study detail */
var EXTRA={
tallyaisle:{acc:"#790B13",accInk:"#FFF0DC",tools:"Figma · Photoshop · Illustrator",timeline:"Self-initiated concept · 2026",overview:"TallyAisle is a mobile inventory concept shaped by real closing-time counts in small retail. Staff photograph a shelf, review grouped counts photo by photo, and only combine totals when ready — so every number stays traceable to the shelf it came from.",insights:["<b>Counts happen standing up, one-handed,</b> often between customers — the flow must pause and resume without losing place.","<b>Grouping is the decision:</b> similar items at different values must stay separate, or reorder numbers quietly go wrong.","<b>Trust needs evidence:</b> a count tied to its photo can be checked later; a memory-based total cannot."],process:["Mapped the real closing-count routine from store experience","Defined the photo → review → combine flow and grouping rules","Designed phone screens in Figma with big tap targets","Built clickable prototype screens for the review flow","Documented status honestly as a concept to test in-store"],features:[["Photo-first count","Start from a shelf photo instead of a blank form."],["Per-photo batches","Each photo keeps its own count until you combine."],["Grouped totals","Counts stay separated by category and value."],["One-hand review","Large tap targets for standing, interrupted work."],["Totals bar","Running total always visible while reviewing."],["Pause & resume","Put the phone down mid-aisle, lose nothing."]],decisions:[["Review before save","Errors are cheapest to fix while the shelf is still in front of you, so confirmation is a designed step."],["Separate, then combine","Mirroring how staff actually work — photo by photo — prevents totals nobody can trace."],["Burgundy on ivory","Deep crimson on warm cream — high contrast that reads under store lighting; a practical, no-nonsense tool."]],learned:"Designing from a job I actually do taught me to design for interruption first and the happy path second.",screens:[["Home — tonight's count","Open batches, photo count and running total at a glance."],["Review — grouped count","Adjust each group beside the photo it came from."],["Result — combined totals","Final totals by group, ready to save or recount."]]},
freshfades:{acc:"#790B13",accInk:"#FFF0DC",tools:"Figma · VS Code · HTML · CSS · JavaScript",timeline:"Sample concept · Dec 2026",overview:"Fresh Fades is a sample one-page barbershop website built to answer three questions fast: what services are offered, where is it, and can I book today? Pricing is call-to-confirm — no prices are invented. It is a concept/sample, not a live client site, and no reviews or results are claimed.",insights:["<b>Visitors compare shops quickly</b> on a phone — services, place and booking must be visible without hunting.","<b>Trust cannot be faked</b> on a sample, so clarity and plain call-for-pricing carry the page instead of invented prices or testimonials.","<b>Thumb reach decides:</b> the booking action has to follow the visitor on mobile."],process:["Reviewed common small-barbershop site patterns and gaps","Defined the ten-second hierarchy: services, place, book","Designed the one-pager in Figma, mobile first","Hand-coded the sample in HTML, CSS and JavaScript","Labelled it clearly as a sample concept"],features:[["Answer-first hero","Shop, hours and booking before any scrolling."],["Services, call for pricing","Services in a scannable list; pricing confirmed by phone."],["Sticky book action","Booking stays in thumb reach on mobile."],["Call option","For visitors who would rather just phone."],["Sharp identity","Deep burgundy and warm ivory — premium, not loud."],["Fast one-pager","No heavy template slowing the first load."]],decisions:[["No invented prices","Where pricing is not published, the page says call to confirm instead of making numbers up."],["One page, one job","A barbershop visitor has one job — get a chair. Everything else supports that."],["No fake proof","Sample status is stated plainly; design earns attention without invented reviews."]],learned:"A small-business page is a decision tool, not a brochure — every section must help the visitor choose.",screens:[["Hero — book in seconds","Name, hours, services and booking above the fold."],["Services — call for pricing","The service list, scannable in one glance."],["Visit — location & hours","Everything needed to walk in, no digging."]]},
leons:{acc:"#790B13",accInk:"#FFF0DC",tools:"Figma · VS Code · HTML · CSS · JavaScript",timeline:"Sample concept · Dec 2026",overview:"Leon's Driving School is a sample website concept that turns overlapping lesson bundles into a calm, comparable choice for nervous new drivers (and parents researching with them). Labelled as a sample, not a live client.",insights:["<b>New drivers buy confidence,</b> not lesson counts — tone and guidance matter as much as price.","<b>Small inclusions decide value:</b> mock test and test-day car belong in the comparison, not hidden terms.","<b>Two readers, one page:</b> learner and parent need the same clarity at the same time."],process:["Compared how driving schools present packages","Defined licence-stage paths (L, test booked, refresher)","Designed comparison-first layout in Figma","Hand-coded the sample site responsively","Kept sample labelling and honest status throughout"],features:[["Package comparison","Lessons, mock test and car aligned row by row."],["Stage guidance","'Just got your L?' paths to a starting point."],["Clear price cards","What is included, stated plainly."],["Call / WhatsApp actions","Low-pressure ways to ask a question."],["Calm visual tone","Spacing and plain language lower anxiety."],["Mobile-first layout","Research happens on phones, often together."]],decisions:[["Comparison before persuasion","Aligned rows beat paragraphs when bundles differ by small, important inclusions."],["Guidance by stage","Recommending a starting point beats making anxious visitors self-diagnose."],["Calm over salesy","Confidence is the product; design should feel like a patient instructor."]],learned:"When the audience is anxious, clarity is a feature — and comparison design is where trust is won.",screens:[["Hero — calm confidence","Patient instruction, clear next step, no pressure."],["Packages — compare clearly","Inclusions aligned so differences are obvious."],["Enquire — call or WhatsApp","Ask in the channel that feels easiest."]]},
wellquest:{acc:"#7c5cff",tools:"Figma · Illustrator · After Effects",timeline:"Langara capstone · 8-person team",overview:"WellQuest (Well Quest) was our Langara capstone: a mobile fitness/nutrition app connecting customers with nutritional coaches, sold white-label to fitness centres with standard and premium subscriptions by coach/team size. I worked in the UI/UX role on an 8-person design + development team. Tagline: \u2018Achieve your nutrition goals with Well Quest.\u2019 Team tech: React Native, Node.js/Express, AWS EC2 and Netlify.",insights:["<b>Competitors researched:</b> MyFitnessPal, Strongr, Lifesum and Fit Tracker — personalisation was the gap we designed into.","<b>Two audiences, two colours:</b> Blue Lotus for customers, Clover Green for nutritional coaches, Blaze Orange for calls to action.","<b>Onboarding earns the plan:</b> gender, age, activity level, goal, height, weight and units feed the personalised nutrition plan."],process:["Competitor analysis (MyFitnessPal, Strongr, Lifesum), personas and user flow","Wireframes + usability testing, then branding, logo and colour system","Hi-fi mockups and a customer UI kit with reusable components","Landing page, iterative design with user feedback and usability tests","Alpha/beta prototype milestones and bug bash with the dev team"],features:[["Ask Welly","AI nutrition-plan assistant with personalised guidance."],["Scan / log food","Scan meals or barcodes to log calories faster."],["Calories + progress","Weight and caloric-intake tracking over time."],["Personal coach","Schedule appointments; coach builds your plan."],["Coach tracking","Coaches track client progress in real time."],["Choose your side","Customer vs coach paths from first launch."]],decisions:[["W+Q monogram","Leaf in the Q for naturalness/health; joined letters for teamwork. Logo and illustrations in Illustrator."],["Colour-coded roles","Blue Lotus (customer), Clover Green (coach), Blaze Orange CTAs, Charcoal Grey #3E325A text."],["Beckman + Helvetica Neue","Modern minimalist display type with a clean app text face; flat unicolor icons and card UI kit."]],learned:"Capstone teamwork taught me to design one product for two users at once — and to defend UI decisions with personas, flows and usability findings, not taste. Motion graphics for the project were made in After Effects.",screens:[["Choose your side","Customer or nutritional coach — the fork that shapes the whole app."],["Progress","Weight and calorie progress the customer and coach both follow."],["Coach — my customers","The coach\u2019s view: clients, plans and real-time tracking."]]},
loanease:{acc:"#2f7fe0",tools:"Figma",timeline:"Team design project",overview:"LoanEase is a web platform designed to streamline the search and application process for scholarships and student loans, making it easier for students to find, compare and apply for financial aid options — with budget tracking for informed education-finance decisions. Headline: \u2018Finance Your Future Easily\u2019; logo tagline: \u2018Discover, Apply and Ease your Budget.\u2019 A team project with multiple contributors\u2019 frames.",insights:["<b>Three-step promise:</b> look for the loan or scholarship that best suits you, select and get all the information, fill the application letter.","<b>Budgeting is part of aid:</b> pockets, goals and expenses sit beside the loan, not in a separate app.","<b>Rationale documented:</b> annotation frames explain landing, about, login, sign-up and dashboard decisions."],process:["Mapped the student journey: discover, compare, apply, budget","Designed landing iterations and 3-step sign-up with email confirmation","Built the dashboard: stats, interest calculator, My Budget","Designed loans/scholarships listings, advice, news and FAQ","Created mobile versions of landing, dashboard, listings and auth"],features:[["Loans listing","Browse and compare student loan options."],["Scholarships listing","Scholarships beside loans, one search habit."],["Interest calculator","Loan amount, term and rate with progress donut."],["My Budget pockets","Materials, Projects and xmas Shop pockets."],["Goals + expenses","Loan goals with income/housing/lifestyle table."],["Advice, news & FAQ","Guidance articles and loan-scholarship answers."]],decisions:[["Royal-blue dashboard","Blue sidebar with light-blue budget panel and white cards; orange/yellow accents for reminders."],["Graduation-cap logo","Instant education-finance signal, with the Discover/Apply/Ease tagline locked up beneath."],["Stat cards up top","Interest rate, credit score, savings and paid — the four numbers a student checks first."]],learned:"Designing with multiple contributors taught me component discipline — buttons, product cards, rating cards, budget and calculator modules had to stay consistent across desktop and mobile.",screens:[["Landing","\u2018Finance Your Future Easily\u2019 — discover, apply, ease your budget."],["Loans listing","Compare loan options before starting an application."],["Scholarships listing","Scholarships presented with the same clarity as loans."]]},
styleconnect:{acc:"#e58bb1",tools:"Figma",timeline:"Integrated project",overview:"StyleConnect is a marketplace connecting beauty, grooming and wellness professionals with clients in British Columbia — at home or at the professional\u2019s place. \u2018Unleash your Styles at Home\u2019: discover, book and enjoy top-tier beauty services effortlessly, with quality, convenience and transparency. Value props: at-home services in BC, great prices and a 24/7 support team.",insights:["<b>Place is the first choice:</b> home or the professional\u2019s place changes everything downstream, so booking starts there.","<b>Professionals are users too:</b> \u2018freedom to manage your schedule and bookings\u2019 drives the pro-side design.","<b>Design system first:</b> a dedicated system page keeps mobile, web and overlays consistent."],process:["Defined client and professional journeys end to end","Built the design system: components, ratings, listing screens","Designed mobile home, services, professional and booking flows","Designed web home, services, search and booking at 1440","Added schedule states and both-parties rating with photo upload"],features:[["Service discovery","Makeup, hair and therapy services near you."],["Professional profiles","Gallery, description, services and prices."],["3-step booking","Place → date/time → confirm appointment."],["Secure payment","Booking payment with SSL-secured note."],["Schedule","Upcoming, past and cancelled bookings."],["Ratings & reviews","0–5 stars, camera upload and comments."]],decisions:[["At-home first","The doorstep promise leads the copy and the booking flow, not buried in FAQs."],["Pro onboarding in steps","Gallery (up to 6 images), per-service prices and address, reviewed in 3–5 days."],["Both-parties rating","Clients and professionals rate each other — trust runs both ways in someone\u2019s home."]],learned:"Marketplace design means designing trust twice — once for the client opening their door, once for the professional walking through it.",screens:[["Home — services near you","Beauty, grooming and wellness professionals in BC."],["Booking — place, date, time","Choose where, pick a slot, confirm the appointment."],["Schedule & ratings","Upcoming bookings and reviews from both parties."]]},
brunchwood:{acc:"#e8a04c",tools:"Figma",timeline:"Landing-page design · desktop + mobile",overview:"Brunchwood is a café landing-page design built around one line: \u2018Where Brunch Feels Like Home.\u2019 Brunch made fresh, just for you — signature dishes with bold flavours, fresh ingredients and cozy comfort, served with artisanal coffee. Designed as a 1440 desktop page and a 376 mobile page with a dedicated light colour palette.",insights:["<b>Feeling before menu:</b> \u2018more than just a café — a place where brunch lovers gather\u2019 sets the hierarchy.","<b>Famous fluffy pancakes</b> and handcrafted lattes are the proof points the page keeps returning to.","<b>A quote sets the tone:</b> \u2018I have measured out my life with coffee spoons.\u2019"],process:["Defined the story arc: hero promise → dishes → craft → proof → community","Built the light colour palette as its own reference frame","Designed the 1440 desktop landing page section by section","Reflowed the story into the 376 mobile version","Closed with testimonial, newsletter and footer"],features:[["Hero promise","\u2018Where Brunch Feels Like Home.\u2019"],["Signature dishes","Pancakes with maple syrup lead the menu story."],["Craft process","Fresh & local, handmade, served with warmth."],["About the café","A gathering place for brunch lovers."],["Testimonial","\u2018The pancakes are heavenly…\u2019"],["Newsletter","Exclusive deals & brunch specials."]],decisions:[["Light palette","Warm and fresh, matching a morning product — never dark or heavy."],["Craft in three beats","Sourced, handmade, served — the process is the persuasion."],["Community close","The page ends by inviting regulars in, not just first visits."]],learned:"A landing page for a feeling-led business lives or dies on sequence — promise, appetite, craft, proof, invitation.",screens:[["Hero — feels like home","The promise and the pancakes, first screen."],["Signature dishes","Bold flavours, fresh ingredients, cozy comfort."],["Craft + community","How brunch is made, and the newsletter invitation."]]},
caat:{acc:"#790B13",tools:"Figma",timeline:"Mobile UX flow · 360x800",overview:"CAAT is a mobile government-service style application flow designed in Figma with a clickable prototype: select a service, fill information, upload documents against a checklist, submit, and track application status through reviewed, approved and on the way to success.",insights:["<b>One job per screen:</b> a long official application becomes five short steps.","<b>Rules before upload:</b> JPG/PNG/PDF/ZIP, 5MB limit shown in the checklist, not after an error.","<b>Status is part of the product:</b> applicants see reviewed, approved, on the way."],process:["Mapped the application journey end to end","Designed service selection and information sections","Built document upload with checklist states","Designed submitted, status and success screens","Connected the flow as a Figma prototype"],features:[["Select service","Start by choosing what you are applying for."],["Fill information","Personal details in clear sections."],["Upload documents","Checklist with formats and size limits."],["Submitted","Confirmation that the application went through."],["Track status","Reviewed, approved, on the way."],["Success","Clear end state, no guessing."]],decisions:[["Step-by-step over one form","Progress stays visible and each screen stays calm."],["Checklist first","Document rules shown before upload prevent failed submissions."],["Status timeline","Trust comes from knowing what happens next."]],learned:"Designing for official services is mostly removing fear: clear steps, rules up front, and always showing what happens next.",screens:[["Select service","Choose the service to apply for."],["Upload documents","Checklist with accepted formats."],["Application status","Reviewed, approved, on the way."]]},

};
PROJECTS.forEach(function(p){var e=EXTRA[p.id];for(var k in e)p[k]=e[k]});
function rowHTML(icon,title,sub,num){return '<div class="scr-row"><span class="scr-ico">'+icon+'</span><div><b>'+title+'</b><span>'+sub+'</span></div><span class="num">'+num+'</span></div>'}
function phoneShell(p,inner){return '<div class="mock app-phone" style="--acc:'+p.acc+';--acc-ink:'+(p.accInk||'#24070C')+'" aria-hidden="true"><div class="notch"></div>'+inner+'</div>'}
function shotHTML(cls,d){
  return '<span class="mock shot-wrap '+cls+'" style="aspect-ratio:'+d[2]+'/'+d[3]+'">'
    +'<img class="shot-img" src="'+d[0]+'" alt="'+d[1]+'" width="'+d[2]+'" height="'+d[3]+'" loading="lazy" decoding="async"></span>';
}
/* fade screenshots in over their skeleton once loaded (capture: load doesn't bubble) */
function shotDone(e){
  var t=e.target;
  if(t&&t.classList&&t.classList.contains("shot-img")&&t.parentNode)t.parentNode.classList.add("loaded");
}
document.addEventListener("load",shotDone,true);
document.addEventListener("error",shotDone,true);
function screenHTML(p,v){
 v=v||0;
 if(p.id==="wellquest"){
  var wq=[["assets/wellquest-1-customer-dashboard.webp","WellQuest customer dashboard — caloric overview, today target and coach appointment",393,1175],
          ["assets/wellquest-2-choose-your-side.webp","WellQuest choose your side screen — customer or nutritional coach",393,852],
          ["assets/wellquest-3-progress.webp","WellQuest progress screen — weight and calorie tracking",386,1200],
          ["assets/wellquest-4-coach-customers.webp","WellQuest coach view — my customers list",393,846]];
  var w=wq[Math.min(v,3)];
  return shotHTML("shot-phone",w);
 }
 if(p.id==="loanease"){
  var le=[["assets/loanease-2-dashboard.webp","LoanEase dashboard — budget pockets, goals, credit score and interest calculator",1200,776],
          ["assets/loanease-1-landing.webp","LoanEase landing page — Finance Your Future Easily",519,1200],
          ["assets/loanease-3-loans.webp","LoanEase loans listing page",1200,956],
          ["assets/loanease-4-scholarships.webp","LoanEase scholarships listing page",1200,956]];
  var l=le[Math.min(v,3)];
  return shotHTML("shot-wide",l);
 }
 if(p.id==="caat"){
  var ca=[["assets/caat-1-select-service.webp","CAAT home — select service, SIN card and policy announcements",720,1600],
          ["assets/caat-2-upload-documents.webp","CAAT upload documents checklist",720,1600],
          ["assets/caat-3-application-status.webp","CAAT application status timeline",720,1600],
          ["assets/caat-4-application-success.webp","CAAT application approved success screen",720,1600]];
  return shotHTML("shot-phone",ca[Math.min(v,3)]);
 }
 if(p.id==="tallyaisle"){
  if(v===1)return phoneShell(p,'<div class="scr-top"><span class="scr-logo">Tally<i>Aisle</i></span><span class="scr-chip">Photo 3 of 6</span></div><p class="scr-h">Review count</p><p class="scr-sub">Shelf photo · Aisle 4 — drinks</p><div class="scr-card">'+rowHTML("🥤","Cola 355 ml","By denomination · $1.25","×24")+rowHTML("🧃","Juice boxes","By category · kids","×18")+rowHTML("💧","Water 500 ml","By denomination · $0.99","×36")+'</div><div class="scr-btn acc">Confirm this photo ✓</div>');
  if(v===2)return phoneShell(p,'<div class="scr-top"><span class="scr-logo">Tally<i>Aisle</i></span><span class="scr-chip dark">Saved</span></div><p class="scr-h">Tonight’s totals</p><p class="scr-sub">6 photos combined · ready to review</p><div class="scr-card dark"><span style="font-size:10px;color:#DCBBA8">TOTAL ITEMS COUNTED</span><div style="font-size:30px;font-weight:900;line-height:1.1">248</div><div class="meter"><i style="width:86%"></i></div></div><div class="scr-card">'+rowHTML("$","$1.25 items","Grouped by value","64")+rowHTML("$","$0.99 items","Grouped by value","92")+rowHTML("▦","Other categories","Snacks · candy · gum","92")+'</div><div class="scr-btn">Save count</div>');
  return phoneShell(p,'<div class="scr-top"><span class="scr-logo">Tally<i>Aisle</i></span><span class="scr-chip">Closing</span></div><p class="scr-h">Count from a photo.</p><p class="scr-sub">Snap a shelf. Review the grouped count.</p><div class="scr-card acc"><b style="font-size:12px">📷 Photo count</b><div style="font-size:10.5px">3 photos · 128 items so far</div><div class="meter" style="background:rgba(255,240,220,.35)"><i style="width:54%;background:#FFF0DC"></i></div></div><div class="scr-card">'+rowHTML("🥤","Drinks — Aisle 4","Photo 3 · in review","78")+rowHTML("🍫","Snacks — Aisle 2","Photo 2 · confirmed","50")+rowHTML("🍬","Candy & gum","Not started yet","—")+'</div><div class="scr-btn">📷 Count next shelf</div>');
 }
 if(p.id==="styleconnect"){
  if(v===1)return phoneShell(p,'<div class="scr-top"><span class="scr-logo">Style<i>Connect</i></span><span class="scr-chip">Booking</span></div><p class="scr-h">Book your appointment</p><p class="scr-sub">Haircut — David · Beard trim</p><div class="scr-card"><b style="font-size:11px">1 · Choose place</b><div class="style-tags"><span class="on">🏠 At my home</span><span>At professional\u2019s</span></div></div><div class="scr-card"><b style="font-size:11px">2 · Date &amp; time</b><div class="style-tags"><span>Sat 10:00</span><span class="on">Sat 11:30</span><span>Sun 9:00</span></div></div><div class="scr-card">'+rowHTML("🔒","Secure payment","SSL-secured checkout","✓")+'</div><div class="scr-btn acc">3 · Confirm appointment</div>');
  if(v===2)return phoneShell(p,'<div class="scr-top"><span class="scr-logo">Style<i>Connect</i></span><span class="scr-chip dark">Schedule</span></div><p class="scr-h">Your bookings</p><div class="style-tags"><span class="on">Upcoming</span><span>Past</span><span>Cancelled</span></div><div class="scr-card">'+rowHTML("✂","Haircut — David","Sat 11:30 · at your home","★ 4.9")+rowHTML("💆","Therapist session","Next week · at professional\u2019s","★ 5.0")+'</div><div class="scr-card"><b style="font-size:11px">Rate your last visit</b><div style="font-size:17px;letter-spacing:3px">★★★★★</div><span class="scr-sub">Both parties rate — photo + comment</span></div><div class="scr-btn">Book again</div>');
  return phoneShell(p,'<div class="scr-top"><span class="scr-logo">Style<i>Connect</i></span><span class="scr-chip">BC · At home</span></div><p class="scr-h">Unleash your Styles at Home</p><p class="scr-sub">Beauty, grooming &amp; wellness — right to your doorstep.</p><div class="scr-card">'+rowHTML("💄","Makeup Artist","Vancouver, BC · at home","★ 4.9")+rowHTML("✂","Hair Specialist","Haircut · beard trim","★ 4.8")+rowHTML("💆","Therapist","Wellness sessions","★ 5.0")+'</div><div class="scr-btn acc">Discover services</div>');
 }
 if(p.id==="brunchwood"){
  var bwBody;
  if(v===1)bwBody='<span class="scr-chip">Signature dishes</span><h4 style="margin-top:9px">Pancakes with Maple Syrup</h4><p>Bold flavours, fresh ingredients and cozy comfort — with artisanal coffee on the side.</p><div class="price-row"><span>Fluffy pancakes</span><b>Signature</b></div><div class="price-row"><span>Handcrafted latte</span><b>House</b></div>';
  else if(v===2)bwBody='<span class="scr-chip">How we craft it</span><h4 style="margin-top:9px">The Perfect Brunch Experience</h4><p>Fresh &amp; locally sourced · handmade with care · served with warmth.</p><div class="price-row"><span>Join the Brunchwood Community</span><b>Newsletter</b></div><div class="price-row"><span>Exclusive deals &amp; brunch specials</span><b>Sign up</b></div>';
  else bwBody='<span class="scr-chip">Brunch made fresh, just for you</span><h4 style="margin-top:9px">Where Brunch Feels Like Home.</h4><p>More than a café — a place where brunch lovers gather, from fluffy pancakes to handcrafted lattes.</p><div class="price-row"><span>Signature pancakes</span><b>Maple syrup</b></div><div class="price-row"><span>Artisanal coffee</span><b>On the side</b></div>';
  var bwPanel='<div class="site-panel" style="background:#FFFBF37ec;color:#4a2f18;border:1px solid #f0dcbc"><span style="font-size:.68rem;letter-spacing:.12em;color:#a97b45">GUEST LOVE</span><div class="big" style="font-size:1.15rem;line-height:1.25">“The pancakes are heavenly…”</div><p style="color:#8a6a45">— Brunchwood regular</p><span class="scr-chip">Join the community</span></div>';
  return '<div class="mock browser site" style="--acc:'+p.acc+';--acc-ink:'+(p.accInk||'#24070C')+';background:#FFFBF3af2" aria-hidden="true"><div class="chrome"><i></i><i></i><i></i><span class="url">brunchwood · landing page design</span></div><div class="body"><div class="site-hero"><div>'+bwBody+'</div>'+bwPanel+'</div><div class="site-actions"><span class="acc">See signature dishes</span><span class="ghost">Our story</span><span class="ghost">Newsletter</span></div></div></div>';
 }
 if(p.id==="freshfades"){
  var prices=v===1?'<div class="price-row"><span>Skin fade</span><b>Call</b></div><div class="price-row"><span>Classic cut</span><b>Call</b></div><div class="price-row"><span>Cut + beard</span><b>Call</b></div><div class="price-row"><span>Kids cut</span><b>Call</b></div>':'<div class="price-row"><span>Skin fade</span><b>Call</b></div><div class="price-row"><span>Cut + beard</span><b>Call</b></div><div class="price-row"><span>Hot towel finish</span><b>Call</b></div>';
  var panel=v===2?'<div class="site-panel"><span style="font-size:.68rem;letter-spacing:.12em;color:#C4A08E">VISIT</span><div class="big">Walk-ins welcome</div><p>Call to confirm today\'s hours · Directions one tap away.</p><span class="scr-chip">Get directions</span></div>':'<div class="site-panel"><span style="font-size:.68rem;letter-spacing:.12em;color:#C4A08E">NEXT CHAIR</span><div class="big">Today</div><p>Book in under a minute, or just walk in.</p><span class="scr-chip">Book a chair</span></div>';
  return '<div class="mock browser site" style="--acc:'+p.acc+';--acc-ink:'+(p.accInk||'#24070C')+'" aria-hidden="true"><div class="chrome"><i></i><i></i><i></i><span class="url">freshfades · sample concept</span></div><div class="body"><div class="site-hero"><div><span class="scr-chip">Walk-ins welcome</span><h4 style="margin-top:9px">Fresh Fades Barbershop</h4><p>Sharp cuts. Walk-ins welcome — call for pricing.</p>'+prices+'</div>'+panel+'</div><div class="site-actions"><span class="acc">Book a chair</span><span class="ghost">Call the shop</span><span class="ghost">Get directions</span></div></div></div>';
 }
 if(p.id==="leons"){
  var packs=v===1?'<div class="price-row"><span>Starter · 5 lessons</span><b>Compare</b></div><div class="price-row"><span>Road-test ready · 10 + mock test</span><b>Popular</b></div><div class="price-row"><span>Test-day car included</span><b>✓ Yes</b></div>':'<div class="price-row"><span>Just got your L?</span><b>Start here</b></div><div class="price-row"><span>Test booked?</span><b>Mock test pack</b></div><div class="price-row"><span>Refresher</span><b>2 lessons</b></div>';
  var panel2=v===2?'<div class="site-panel"><span style="font-size:.68rem;letter-spacing:.12em;color:#C4A08E">QUESTIONS?</span><div class="big">Ask us</div><p>Call or WhatsApp — tell us your licence stage.</p><span class="scr-chip">WhatsApp</span></div>':'<div class="site-panel"><span style="font-size:.68rem;letter-spacing:.12em;color:#C4A08E">POPULAR PACKAGE</span><div class="big">10 lessons</div><p>+ mock test + test-day car. Compared clearly, no hidden terms.</p><span class="scr-chip">See packages</span></div>';
  return '<div class="mock browser site" style="--acc:'+p.acc+';--acc-ink:'+(p.accInk||'#24070C')+'" aria-hidden="true"><div class="chrome"><i></i><i></i><i></i><span class="url">leonsdriving · sample concept</span></div><div class="body"><div class="site-hero"><div><span class="scr-chip">Calm, patient instruction</span><h4 style="margin-top:9px">Leon’s Driving School</h4><p>Pass your road test with a plan that fits your stage.</p>'+packs+'</div>'+panel2+'</div><div class="site-actions"><span class="acc">See lesson packages</span><span class="ghost">Call</span><span class="ghost">WhatsApp</span></div></div></div>';
 }
 return "";
}

/* ---------- render work ---------- */
var grid=document.getElementById("workGrid");
function mockHTML(p,v){return screenHTML(p,v||0)}
PROJECTS.forEach(function(p,i){
  var b=document.createElement("button");
  b.className="card rv"; b.dataset.cats=p.cats.join(" "); b.dataset.id=p.id;
  b.setAttribute("data-cursor","Case study");
  b.setAttribute("aria-label","Open case study: "+p.title);
  b.innerHTML='<div class="thumb '+p.thumb+'" style="--acc:'+p.acc+';--acc-ink:'+(p.accInk||'#24070C')+'"><span class="badge">'+p.badge+'</span>'+mockHTML(p)+'<span class="mock-note">'+(p.real?'Real Figma screen':'Design mockup')+' · '+p.status+'</span><span class="open">↗</span></div>'
    +'<div class="card-body"><p class="context">'+p.context+'</p><h3>'+p.title+'</h3><p class="outcome">'+p.outcome+'</p>'
    +'<div class="tags">'+p.tags.map(function(t){return "<span>"+t+"</span>"}).join("")+'</div>'
    +'<div class="card-foot"><span>Read case study →</span><span>0'+(i+1)+' / 0'+PROJECTS.length+'</span></div></div>';
  b.addEventListener("click",function(){openCase(p.id)});
  grid.appendChild(b);
});

/* filters */
document.querySelectorAll(".chip").forEach(function(chip){
  chip.addEventListener("click",function(){
    document.querySelectorAll(".chip").forEach(function(c){c.classList.remove("on")});
    chip.classList.add("on");
    var f=chip.dataset.filter;
    document.querySelectorAll(".card").forEach(function(card){
      var show=f==="all"||card.dataset.cats.split(" ").indexOf(f)>-1;
      card.classList.toggle("hide",!show);
      if(show&&!reduced){card.animate([{opacity:0,transform:"translateY(16px) scale(.985)"},{opacity:1,transform:"none"}],{duration:420,easing:"cubic-bezier(.2,.8,.2,1)"})}
    });
  });
});

/* ---------- case study modal ---------- */
var overlay=document.getElementById("overlay"),csBody=document.getElementById("csBody"),lastFocus=null;
function annoList(items){return '<ul class="anno">'+items.map(function(a,i){return '<li><span class="pin">'+(i+1)+'</span><span>'+a+'</span></li>'}).join("")+"</ul>"}
function openCase(id){
 var idx=PROJECTS.findIndex(function(p){return p.id===id}),p=PROJECTS[idx];
 var next=PROJECTS[(idx+1)%PROJECTS.length];
 document.getElementById("csCrumb").textContent="Case study 0"+(idx+1)+" — "+p.badge;
 csBody.innerHTML=
  '<p class="context">'+p.context+'</p>'
 +'<h3 id="csTitle">'+p.title+'</h3><p class="sub">'+p.outcome+'</p>'
 +'<div class="tags" style="margin-top:18px">'+p.tags.map(function(t){return "<span>"+t+"</span>"}).join("")+'</div>'
 +'<div class="meta-row"><div><span>My role</span><b>'+p.role+'</b></div><div><span>Tools used</span><b>'+p.tools+'</b></div><div><span>Timeline</span><b>'+p.timeline+'</b></div><div><span>Status</span><b>'+p.status+'</b></div></div>'
 +'<figure class="cs-hero" style="--acc:'+p.acc+';--acc-ink:'+(p.accInk||'#24070C')+'">'+mockHTML(p,0)+'<figcaption>'+(p.real?'Real Figma screen':'Design mockup visual')+' · '+p.status+'</figcaption></figure>'
 +'<div class="keypoint" style="margin-top:22px"><i>KEY POINT</i><span>'+p.key+'</span></div>'
 +'<div class="cs-sec"><p class="kicker">Overview</p><h4>The project in short</h4><p>'+p.overview+'</p></div>'
 +'<div class="cs-sec"><p class="kicker">The problem</p><h4>What was actually broken</h4><p>'+p.problem+'</p><div class="vs">'
 +'<div class="vs-panel old"><span class="vs-tag">✕ Before / old way</span><h5>'+p.oldTitle+'</h5><div class="wire"><i class="w60"></i><i></i><i class="big"></i><i class="w40"></i></div>'+annoList(p.oldAnno)+'</div>'
 +'<div class="vs-panel new"><span class="vs-tag">✓ After / new design</span><h5>'+p.newTitle+'</h5><div class="wire"><i class="w60 lime"></i><i></i><i class="big lime"></i><i class="w40"></i></div>'+annoList(p.newAnno)+'</div></div></div>'
 +'<div class="cs-sec"><p class="kicker">The challenge</p><h4>Three problems that shaped the design</h4><div class="problems">'
 +p.challenges.map(function(c,i){return '<div class="problem"><span class="n">0'+(i+1)+'</span><b>'+c[0]+'</b><p>'+c[1]+'</p></div>'}).join("")+'</div></div>'
 +'<div class="cs-sec"><p class="kicker">Research &amp; insights</p><h4>What I based decisions on</h4><div class="cs-cols"><div class="cs-box"><h5>Insights</h5><ul>'
 +p.insights.map(function(x){return "<li>"+x+"</li>"}).join("")+'</ul></div>'
 +'<div class="cs-box"><h5>Honest evidence note</h5><ul><li>Insights come from <b>direct experience, desk review and project work</b> — not invented user statistics.</li><li>No metrics, users, revenue or client results are claimed.</li><li>Status: <b>'+p.status+'</b>.</li></ul></div></div></div>'
 +'<div class="cs-sec"><p class="kicker">Process</p><h4>Discover → define → design → develop → deliver</h4><div class="cs-process">'
 +["Discover","Define","Design","Develop","Deliver"].map(function(step,i){return '<div class="cs-step"><span class="n">0'+(i+1)+'</span><b>'+step+'</b><p>'+p.process[i]+'</p></div>'}).join("")+'</div></div>'
 +'<div class="cs-sec"><p class="kicker">Screens</p><h4>Key screens, annotated</h4><p>'+(p.real?'Real screens from the Figma file, annotated.':'Design mockup screens showing the core flow.')+'</p><div class="screens">'
 +p.screens.map(function(sc,i){return '<figure class="screen-card" style="--acc:'+p.acc+';--acc-ink:'+(p.accInk||'#24070C')+'">'+mockHTML(p,p.gallery?i+1:i)+'<figcaption><b>'+sc[0]+'</b><span>'+sc[1]+'</span></figcaption></figure>'}).join("")+'</div></div>'
 +'<div class="cs-sec"><p class="kicker">Key features</p><h4>What the design includes</h4><div class="feat-grid">'
 +p.features.map(function(f){return '<div class="feat"><i>✓</i><div><b>'+f[0]+'</b><span>'+f[1]+'</span></div></div>'}).join("")+'</div></div>'
 +'<div class="cs-sec"><p class="kicker">The solution</p><h4>Design decisions, and why</h4><div class="decisions">'
 +p.decisions.map(function(d){return '<div class="decision"><b>'+d[0]+'</b><p>'+d[1]+'</p></div>'}).join("")
 +'</div><div class="solution" style="margin-top:20px"><div>'+mockHTML(p,1)+'</div><ul>'
 +p.solution.map(function(x){return "<li>"+x+"</li>"}).join("")+'</ul></div></div>'
 +'<div class="cs-sec"><p class="kicker">Outcome &amp; reflection</p><h4>Where it stands, honestly</h4><div class="outcome-grid">'
 +'<div class="outcome-card dark"><span>Outcome / status</span><b>'+p.status+'</b><p>'+p.outcome+'</p></div>'
 +'<div class="outcome-card"><span>What I learned</span><b>Reflection</b><p>'+p.learned+'</p></div>'
 +'<div class="outcome-card"><span>Next steps</span><b>If this continued</b><p>'+p.next+'</p></div></div></div>'
 +'<div class="sheet-foot"><button class="btn ghost" id="csBack">← All work</button><button class="btn lime" id="csNext">Next: '+next.title.split(" — ")[0]+' →</button></div>';
 lastFocus=document.activeElement;
 overlay.classList.add("open");document.body.style.overflow="hidden";overlay.scrollTop=0;
 document.getElementById("csClose").focus();
 document.getElementById("csBack").addEventListener("click",closeCase);
 document.getElementById("csNext").addEventListener("click",function(){openCase(next.id)});
}
function closeCase(){overlay.classList.remove("open");document.body.style.overflow="";if(lastFocus)lastFocus.focus()}
document.getElementById("csClose").addEventListener("click",closeCase);
overlay.addEventListener("click",function(e){if(e.target===overlay)closeCase()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&overlay.classList.contains("open"))closeCase()});

/* ---------- marquee ---------- */
var words=["UI/UX Design","Front-End Development","Figma","Photoshop · Illustrator · After Effects","VS Code","HTML5 · CSS3 · JavaScript","WordPress","AI Workflows","English · Hindi · Punjabi"];
var seq=words.map(function(w){return "<span>"+w+" <i>✦</i></span>"}).join("");
document.getElementById("marqueeTrack").innerHTML=seq+seq;

/* ---------- theme ---------- */
document.getElementById("themeBtn").addEventListener("click",function(){
  var cur=document.documentElement.getAttribute("data-theme");
  if(!cur)cur=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
  var next=cur==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",next);this.textContent=next==="dark"?"☀":"☾";
});

/* ---------- mobile menu ---------- */
var nav=document.getElementById("mainNav");
document.getElementById("menuBtn").addEventListener("click",function(){nav.classList.toggle("open")});
nav.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})});

/* ---------- scroll: progress, active nav, to-top ---------- */
var sections=["tools","work","services","process","about","lab","resume","faq","contact"];
var scrollTicking=false;
function onScrollFrame(){
  scrollTicking=false;
  var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
  document.getElementById("progress").style.width=(max>0?(h.scrollTop/max)*100:0)+"%";
  var tt=document.getElementById("toTop"),showTop=h.scrollTop>600;tt.classList.toggle("show",showTop);tt.tabIndex=showTop?0:-1;tt.setAttribute("aria-hidden",showTop?"false":"true");
  var current="";
  sections.forEach(function(id){var el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<160)current=id});
  nav.querySelectorAll("a").forEach(function(a){a.classList.toggle("active",a.getAttribute("href")==="#"+current)});
}
window.addEventListener("scroll",function(){
  if(!scrollTicking){scrollTicking=true;requestAnimationFrame(onScrollFrame)}
},{passive:true});
onScrollFrame();
document.getElementById("toTop").addEventListener("click",function(){window.scrollTo({top:0,behavior:reduced?"auto":"smooth"})});

/* ---------- reveal (stats render their real values in HTML) ---------- */
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if(!en.isIntersecting)return;
    en.target.classList.add("in");io.unobserve(en.target);
  });
},{threshold:.14});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});

/* ---------- accordion ---------- */
document.querySelectorAll(".acc-item").forEach(function(item){
  var btn=item.querySelector(".acc-btn"),panel=item.querySelector(".acc-panel");
  function sync(){panel.style.maxHeight=item.classList.contains("open")?panel.scrollHeight+"px":"0px";btn.setAttribute("aria-expanded",item.classList.contains("open"))}
  sync();
  btn.addEventListener("click",function(){
    var was=item.classList.contains("open");
    document.querySelectorAll(".acc-item").forEach(function(i){i.classList.remove("open");i.querySelector(".acc-panel").style.maxHeight="0px";i.querySelector(".acc-btn").setAttribute("aria-expanded","false")});
    if(!was){item.classList.add("open");sync()}
  });
});
var resizeTicking=false;
window.addEventListener("resize",function(){
  if(resizeTicking)return;
  resizeTicking=true;
  requestAnimationFrame(function(){
    resizeTicking=false;
    var open=document.querySelector(".acc-item.open .acc-panel");
    if(open)open.style.maxHeight=open.scrollHeight+"px";
  });
});

/* ---------- tilt + magnetic ---------- */
if(finePointer&&!reduced){
  document.querySelectorAll(".magnetic").forEach(function(el){
    el.addEventListener("mousemove",function(e){
      var r=el.getBoundingClientRect();
      el.style.transform="translate("+((e.clientX-r.left-r.width/2)*.18)+"px,"+((e.clientY-r.top-r.height/2)*.28)+"px)";
    });
    el.addEventListener("mouseleave",function(){el.style.transform=""});
  });
}

/* ---------- living avatar: cursor-scrubbed video frames, reel-style ----------
   The avatar is a real 10s animated video (center -> look left -> center ->
   look right -> center -> look up -> center -> wink -> center), extracted
   frame-by-frame, chroma-keyed, and packed into two sprite sheets. A rAF
   loop lerps a position `p` inside the current segment toward the cursor's
   target and draws exactly one video frame on the canvas, so moving the
   cursor sweeps through the actual head-turn frames. Switching direction
   routes back through the center frames first, like a real head. Idle:
   wink + return to center. Touch: auto look-around, drag to scrub, tap to
   wink. Reduced motion: static center poster, sheets never load. */
(function(){
  var stage=document.getElementById("avatarStage");
  var wrap=document.getElementById("avatarFrames");
  var canvas=document.getElementById("avatarCanvas");
  if(!stage||!wrap||!canvas||reduced)return;
  var hint=document.getElementById("avatarHint");
  var ctx=canvas.getContext("2d");
  var FW=432,FH=457,COLS=8,PER_SHEET=64;
  /* segment offsets into the 115-frame sequence (video frames in comments) */
  var SEG={
    left:{start:0,len:42},    /* center + f16..f56 look left  */
    right:{start:42,len:30},  /* center + f100..f128 look right */
    up:{start:72,len:20},     /* center + f168..f186 look up */
    wink:{start:92,len:23}    /* f206..f228 wink, ends center */
  };
  var sheets=[null,null],live=false,drawnFrame=-1;
  var seg="left",p=0;                       /* current segment + position 0..1 */
  var desiredSeg="left",desiredP=0;          /* cursor target */
  var mode="follow";                        /* follow | wink | auto */
  var winkPhase="return";                   /* return to center, then play */
  var lastPointerAt=performance.now(),pointerX=null,pointerY=null;
  var interacted=false,idleHold=false,nextIdleWink=performance.now()+3400;
  var visible=true,downX=0,downY=0,dragged=false;
  var autoIdx=0,autoHoldUntil=0;
  var AUTO=[["left",1,950],["left",0,420],["right",1,950],["right",0,420],
            ["up",1,850],["up",0,420],["wink",1,250],["left",0,650]];

  function clamp01(v){return Math.max(0,Math.min(1,v))}
  function draw(){
    if(!live)return;
    var s=SEG[seg];
    var idx=s.start+Math.round(p*(s.len-1));
    if(idx===drawnFrame)return;
    drawnFrame=idx;
    var sheet=sheets[idx<PER_SHEET?0:1],local=idx%PER_SHEET;
    ctx.clearRect(0,0,FW,FH);
    ctx.drawImage(sheet,(local%COLS)*FW,Math.floor(local/COLS)*FH,FW,FH,0,0,FW,FH);
  }
  window.__avatarState=function(){
    return {seg:seg,p:+p.toFixed(3),frame:drawnFrame,mode:mode,live:live,
            desiredSeg:desiredSeg,desiredP:+desiredP.toFixed(3)};
  };

  /* sprite sheets load after first paint (idle time, low priority) so they
     never block the hero; poster center frame shows until they arrive */
  var loaded=0;
  function loadSheets(){
    ["assets/avatar-sheet-1.webp","assets/avatar-sheet-2.webp"].forEach(function(src,i){
      var img=new Image();
      img.decoding="async";
      if("fetchPriority" in img)img.fetchPriority="low";
      img.onload=function(){
        sheets[i]=img;
        var done=function(){if(++loaded===2){live=true;draw();stage.classList.add("live")}};
        if(img.decode)img.decode().then(done).catch(done);else done();
      };
      img.src=src;
    });
  }
  if(window.requestIdleCallback)requestIdleCallback(loadSheets,{timeout:1500});
  else setTimeout(loadSheets,350);

  if("IntersectionObserver" in window){
    new IntersectionObserver(function(en){visible=en[0].isIntersecting},{threshold:0.05}).observe(stage);
  }
  function aimAt(px,py){
    var r=stage.getBoundingClientRect();
    var dx=(px-(r.left+r.width/2))/(innerWidth*0.40);
    var dy=(py-(r.top+r.height*0.42))/(innerHeight*0.40);
    dx=Math.max(-1,Math.min(1,dx));dy=Math.max(-1,Math.min(1,dy));
    if(Math.abs(dx)<0.07&&dy>-0.14){desiredP=0;return}       /* near him: center */
    if(dy<-0.30&&Math.abs(dx)<0.55&&Math.abs(dy)>Math.abs(dx)*1.6){
      desiredSeg="up";desiredP=Math.pow(clamp01((-dy-0.12)/0.72),0.85);
    }else if(Math.abs(dx)>=0.07){
      desiredSeg=dx<0?"left":"right";
      desiredP=Math.pow(clamp01((Math.abs(dx)-0.04)/0.80),0.85);
    }else{desiredP=0}                                          /* below him: center */
  }
  function notePointer(e){
    pointerX=e.clientX;pointerY=e.clientY;
    lastPointerAt=performance.now();idleHold=false;
    if(mode!=="wink")mode="follow";
    aimAt(pointerX,pointerY);
    if(!interacted){interacted=true;if(hint)hint.style.opacity="0"}
  }
  document.addEventListener("pointermove",function(e){
    if(e.pointerType==="touch"&&!stage.contains(e.target)&&!e.target.closest(".hero"))return;
    notePointer(e);
  },{passive:true});
  document.addEventListener("pointerdown",function(e){
    downX=e.clientX;downY=e.clientY;dragged=false;
    if(stage.contains(e.target)||e.target.closest(".hero"))notePointer(e);
  },{passive:true});
  stage.addEventListener("pointermove",function(e){
    if(Math.hypot(e.clientX-downX,e.clientY-downY)>12)dragged=true;
  },{passive:true});
  var aimTicking=false;
  window.addEventListener("scroll",function(){
    if(aimTicking)return;
    aimTicking=true;
    requestAnimationFrame(function(){
      aimTicking=false;
      if(pointerX!==null&&performance.now()-lastPointerAt<3500)aimAt(pointerX,pointerY);
    });
  },{passive:true});
  document.addEventListener("mouseleave",function(){lastPointerAt=performance.now()-2900});

  function startWink(){
    if(mode==="wink"||!live)return;
    mode="wink";winkPhase=(seg==="wink"||p<0.02)?"play":"return";
    if(winkPhase==="play"){seg="wink";p=0}
  }
  stage.addEventListener("click",function(){
    if(dragged){dragged=false;return}
    if(!interacted){interacted=true;if(hint)hint.style.opacity="0"}
    lastPointerAt=performance.now();
    startWink();
  });

  /* move p toward target with exponential ease + speed cap, so a fast cursor
     still sweeps through the in-between video frames instead of jumping */
  function moveP(target,dt,tau,maxRate){
    var step=(target-p)*(1-Math.exp(-dt/tau));
    var cap=maxRate*dt/1000;
    if(step>cap)step=cap;else if(step<-cap)step=-cap;
    p=clamp01(p+step);
    return Math.abs(target-p)<0.012;
  }

  var last=performance.now();
  function tick(now){
    requestAnimationFrame(tick);
    var dt=Math.min(64,now-last);last=now;
    if(!visible||document.hidden||!live)return;
    var idleFor=now-lastPointerAt;

    if(mode==="wink"){
      if(winkPhase==="return"){
        if(moveP(0,dt,70,5)){seg="wink";p=0;winkPhase="play"}
      }else{
        p=clamp01(p+dt/780);              /* play wink segment, ends at center */
        if(p>=1){seg="left";p=0;mode="follow";idleHold=true;
                 nextIdleWink=now+6500+Math.random()*3000}
      }
    }else if(!finePointer&&idleFor>4000){
      mode="auto";
      var step=AUTO[autoIdx];
      if(seg!==step[0]){
        if(moveP(0,dt,120,2.2)){seg=step[0];p=0;autoHoldUntil=0}
      }else if(now>=autoHoldUntil){
        if(moveP(step[1],dt,step[0]==="wink"?60:260,step[0]==="wink"?1.4:1.6)){
          if(!autoHoldUntil)autoHoldUntil=now+step[2];
          else{autoIdx=(autoIdx+1)%AUTO.length;autoHoldUntil=0}
        }
      }
    }else{
      mode="follow";
      if(finePointer&&idleFor>3000&&now>=nextIdleWink){startWink()}
      else if(idleHold){desiredP=0;moveP(0,dt,160,2.5)}
      else if(desiredSeg!==seg){
        if(moveP(0,dt,80,4.6)){seg=desiredSeg;p=0}   /* turn back through center */
      }else moveP(desiredP,dt,85,4.6);
    }
    draw();
    /* subtle life on top of the frames: breathing + a small lean into the look */
    var breathe=Math.sin(now/1600);
    var leanX=seg==="left"?-p*5:seg==="right"?p*5:0;
    var leanY=(seg==="up"?-p*4:0)+breathe*2.2;
    wrap.style.transform="translate("+leanX.toFixed(2)+"px,"+leanY.toFixed(2)+"px) scale("+(1.012+breathe*0.004).toFixed(4)+")";
  }
  requestAnimationFrame(tick);
})();

/* ---------- cursor buddy ---------- */
if(finePointer&&!reduced){
  var buddy=document.getElementById("buddy"),label=document.getElementById("buddyLabel");
  var heroEl=document.querySelector(".hero");
  var bx=innerWidth/2,by=innerHeight/2,tx=bx,ty=by,vx=0,vy=0,shown=false;
  document.addEventListener("mousemove",function(e){
    tx=e.clientX+26;ty=e.clientY+30;
    /* mascot steps aside in the hero so the avatar owns the cursor there */
    var hr=heroEl.getBoundingClientRect();
    buddy.style.opacity=(e.clientY>hr.top&&e.clientY<hr.bottom)?"0":"1";
    if(!shown){bx=tx;by=ty;shown=true}
    var t=e.target.closest("[data-cursor],a,button,.chip");
    if(t){buddy.classList.add("grow");label.textContent=t.getAttribute("data-cursor")||"Click"}
    else buddy.classList.remove("grow");
  });
  (function loop(){
    vx=(vx+(tx-bx)*.045)*.82;vy=(vy+(ty-by)*.045)*.82;bx+=vx;by+=vy;
    var tilt=Math.max(-16,Math.min(16,vx*1.6));
    buddy.style.transform="translate("+bx+"px,"+by+"px) rotate("+tilt+"deg)";
    var px=Math.max(-2.4,Math.min(2.4,vx*.35)),py=Math.max(-2,Math.min(2.6,vy*.35));
    buddy.style.setProperty("--px",px+"px");buddy.style.setProperty("--py",py+"px");
    requestAnimationFrame(loop);
  })();
}

/* ---------- copy email / resume ---------- */
function copyText(text,msgEl,msg){
  function done(){msgEl.textContent=msg;setTimeout(function(){msgEl.textContent=""},3200)}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(function(){fallback()})}
  else fallback();
  function fallback(){
    var ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();
    try{document.execCommand("copy");done()}catch(e){msgEl.textContent=text}
    ta.remove();
  }
}
document.getElementById("copyEmail").addEventListener("click",function(){
  copyText(EMAIL,document.getElementById("copyMsg"),"✓ Email copied");
});
var RESUME=[
"ANKUSH THAKUR","UI/UX Designer & Front-End Developer",EMAIL,"LinkedIn: https://www.linkedin.com/in/ankushthakur0/","GitHub: https://github.com/ankushthakur020","",
"SUMMARY","Designer-developer building clean, responsive websites and product interfaces. Langara Web & Mobile Design/Development graduate (2025) with front-line retail supervision experience — designs for real users under real time pressure. Works in English, Hindi and Punjabi.","",
"SKILLS","UI/UX Design · Web/Mobile Design · Figma · Adobe Photoshop · Adobe Illustrator · Adobe After Effects · VS Code · HTML5 · CSS3 · JavaScript · WordPress · Responsive Design · Landing Pages · Prototyping · AI Workflows · Retail Operations · Team Supervision · Scheduling · Inventory · Customer Service · Sales Outreach","",
"PROJECTS","- TallyAisle — inventory-counting app concept for small stores","- WellQuest — Langara capstone (8-person team), UI/UX role: fitness/nutrition app connecting customers with nutritional coaches","- LoanEase — Canadian student loans & scholarships platform (team project)","- StyleConnect — beauty, grooming & wellness booking marketplace (integrated project)","- Brunchwood — café landing-page design, desktop + mobile","- Fresh Fades / Leon's Driving School / Abhi the Barber — sample website concepts","",
"EXPERIENCE","Retail Sales Supervisor, Chevron Burnaby (Willingdon/Cascade) (Aug 2025 — present) — supervises ~8 employees; scheduling, customer service, cash handling, sales, inventory, weekly ordering","Cashier, Chevron Burnaby (Apr 2024 — 2025)","Cashier / Customer Service, Husky (Jan 2023 — Apr 2024)","IT Executive, India (2019 — Sep 2022)","",
"EDUCATION","Langara College — Post-Degree Diploma, Web and Mobile Design/Development (completed May 2025)","Guru Nanak Dev University — BCA (2016 — 2019), WES-assessed","",
"LANGUAGES","English · Hindi · Punjabi"].join("\n");
document.getElementById("dlResume").addEventListener("click",function(){
  var blob=new Blob([RESUME],{type:"text/plain"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="Ankush-Thakur-Resume.txt";a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
  var m=document.getElementById("resumeMsg");m.textContent="✓ Resume downloaded";setTimeout(function(){m.textContent=""},3200);
});
document.getElementById("copyResume").addEventListener("click",function(){
  copyText(RESUME,document.getElementById("resumeMsg"),"✓ Resume copied — paste it anywhere");
});

/* ---------- contact form ---------- */
document.getElementById("contactForm").addEventListener("submit",function(e){
  e.preventDefault();
  var name=document.getElementById("name").value.trim(),
      email=document.getElementById("email").value.trim(),
      type=document.getElementById("type").value,
      msg=document.getElementById("msg").value.trim(),ok=true;
  function check(id,valid){document.getElementById(id).classList.toggle("bad",!valid);if(!valid)ok=false}
  check("f-name",name.length>0);
  check("f-email",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
  check("f-msg",msg.length>=8);
  if(!ok)return;
  var subject=encodeURIComponent(type+" — enquiry from "+name);
  var body=encodeURIComponent("Hi Ankush,\n\n"+msg+"\n\n— "+name+" ("+email+")");
  var a=document.createElement("a");a.href="mailto:"+EMAIL+"?subject="+subject+"&body="+body;document.body.appendChild(a);a.click();a.remove();
});
["name","email","msg"].forEach(function(id){
  document.getElementById(id).addEventListener("input",function(){
    this.closest(".field").classList.remove("bad");
  });
});

;

/* Ask Ankush — retrieval assistant. Answers ONLY from portfolio knowledge below.
   No LLM, no API key, no made-up facts. Unknown/private questions get an honest refusal. */
(function(root){
"use strict";
var KNOWLEDGE = [
 {
  "id": "who",
  "title": "Who is Ankush",
  "keywords": "who ankush about introduce designer developer",
  "answer": "Ankush Thakur is a UI/UX Designer & Front-End Developer. He designs thoughtful product interfaces in Figma and builds clean, responsive websites by hand in HTML, CSS and JavaScript."
 },
 {
  "id": "availability",
  "title": "Availability",
  "keywords": "available hire hiring open work freelance job role junior opportunity remote hybrid onsite",
  "answer": "Yes — Ankush is open to freelance website and UI/UX projects, and to junior UI/UX / front-end roles where he can grow with a product team."
 },
 {
  "id": "contact",
  "title": "Contact",
  "keywords": "contact email reach message hire talk",
  "answer": "You can email Ankush at thakurankush020@gmail.com, or use the contact form at the bottom of this page. He replies in English, Hindi or Punjabi."
 },
 {
  "id": "linkedin-github",
  "title": "LinkedIn and GitHub",
  "keywords": "linkedin github profile code repos social",
  "answer": "LinkedIn: linkedin.com/in/ankushthakur0 — GitHub: github.com/ankushthakur020, where his portfolio and project repos live."
 },
 {
  "id": "education",
  "title": "Education",
  "keywords": "education college langara degree bca university study diploma graduate",
  "answer": "Ankush completed Langara College's Post-Degree Diploma in Web and Mobile Design/Development in 2025, on top of a BCA (Bachelor of Computer Applications) from Guru Nanak Dev University, 2016–2019, WES-assessed."
 },
 {
  "id": "tools",
  "title": "Tools",
  "keywords": "tools figma photoshop illustrator after effects vscode wordpress software stack motion graphics animation",
  "answer": "His everyday toolkit: Figma for UI/UX and prototypes, Adobe Photoshop and Illustrator for visual work, After Effects for motion, VS Code with HTML5, CSS3 and JavaScript for building, WordPress for editable sites, plus AI workflows and responsive design."
 },
 {
  "id": "services",
  "title": "Services",
  "keywords": "services offer build website landing page ui ux front end prototype design system redesign shop business small",
  "answer": "Ankush offers website design & landing pages, UI/UX design in Figma, front-end development, and prototyping & design systems — one person from first sketch to shipped page."
 },
 {
  "id": "process",
  "title": "Process",
  "keywords": "process how work steps design first timeline approve figma before build",
  "answer": "His process: understand the problem, design in Figma (wireframes, then clickable polished screens), build the approved design by hand in VS Code, review on a real phone, then launch. You approve how it looks before a single line is built."
 },
 {
  "id": "languages",
  "title": "Languages",
  "keywords": "languages english hindi punjabi speak communicate",
  "answer": "Ankush works in English, Hindi and Punjabi — explain what you need in whichever language is easiest."
 },
 {
  "id": "retail",
  "title": "Retail experience",
  "keywords": "chevron retail supervisor store experience team supervise husky cashier",
  "answer": "Alongside design, Ankush is a Retail Sales Supervisor at Chevron in Burnaby (promoted Aug 2025), leading a team of about eight — scheduling, inventory, cash handling and customer service. Before that he was a cashier at Chevron and Husky. He designs for real people under real time pressure."
 },
 {
  "id": "it-india",
  "title": "IT experience in India",
  "keywords": "india it executive experience job before canada",
  "answer": "Before Canada, Ankush worked as an IT Executive in India from 2019 to September 2022 — IT support and systems work, with details available on request."
 },
 {
  "id": "tallyaisle",
  "title": "TallyAisle",
  "keywords": "tallyaisle inventory count stock photo aisle store app",
  "answer": "TallyAisle is Ankush's self-initiated inventory-counting app concept for small stores: photograph a shelf, review grouped counts photo by photo, and only combine totals when ready — so every number stays traceable to its shelf. It is a concept, not shipped yet."
 },
 {
  "id": "wellquest",
  "title": "WellQuest",
  "keywords": "wellquest capstone fitness nutrition coach welly langara team coaches coaching",
  "answer": "WellQuest was Ankush's Langara capstone — an 8-person team project where he worked in the UI/UX role. It is a fitness/nutrition app connecting customers with nutritional coaches, with Ask Welly AI nutrition plans, scan-and-log food tracking, and coach appointments."
 },
 {
  "id": "loanease",
  "title": "LoanEase",
  "keywords": "loanease student loan scholarship budget finance canada",
  "answer": "LoanEase is a team design project: a web platform to find, compare and apply for Canadian student loans and scholarships, with a budget dashboard — pockets, goals, interest calculator and expenses — for life after the loan."
 },
 {
  "id": "styleconnect",
  "title": "StyleConnect",
  "keywords": "styleconnect beauty grooming wellness booking marketplace home",
  "answer": "StyleConnect is an integrated design project: a booking marketplace connecting beauty, grooming and wellness professionals with clients in BC — choose home or the professional's place, pick date and time, confirm. Both client and professional flows were designed."
 },
 {
  "id": "brunchwood",
  "title": "Brunchwood",
  "keywords": "brunchwood cafe brunch landing page pancakes",
  "answer": "Brunchwood is a café landing-page design — 'Where Brunch Feels Like Home' — signature dishes, the craft behind the brunch, a testimonial and a community newsletter, designed in desktop and mobile versions."
 },
 {
  "id": "freshfades",
  "title": "Fresh Fades",
  "keywords": "fresh fades barbershop barber sample website booking prices",
  "answer": "Fresh Fades is a sample one-page barbershop website concept — services, location and booking answerable in under ten seconds on a phone, with a sticky Book button and call-for-pricing (no invented prices). It is a sample, not a live client, and no reviews are claimed."
 },
 {
  "id": "leons",
  "title": "Leon's Driving School",
  "keywords": "leon driving school lessons sample website packages road test",
  "answer": "Leon's Driving School is a sample website concept that turns confusing lesson bundles into a clear row-by-row comparison — lessons, mock test, test-day car — with guidance by licence stage for nervous new drivers. Sample, not a live client."
 },
 {
  "id": "abhi",
  "title": "Abhi the Barber",
  "keywords": "abhi barber concept booking website",
  "answer": "Abhi the Barber is a website concept for a barber — services with call-for-pricing (no invented prices), gallery and a one-tap, mobile-first booking flow."
 },
 {
  "id": "ordivo",
  "title": "ORDIVO",
  "keywords": "ordivo brand accessories matte black india concept",
  "answer": "ORDIVO is a premium minimalist accessories brand concept for India — matte black, minimal tonal branding, clean ivory packaging. Design direction is set; it is in development and not launched."
 },
 {
  "id": "quiet-theory",
  "title": "The Quiet Theory",
  "keywords": "quiet theory psychology content instagram youtube brand",
  "answer": "The Quiet Theory is Ankush's faceless psychology and self-development content brand — short-form content with a minimal, premium visual style, designed to feel calm, not loud."
 },
 {
  "id": "youtube",
  "title": "YouTube",
  "keywords": "youtube channel video ai workflows freelancers",
  "answer": "Ankush's YouTube channel is @ankushthakur6134, with practical AI workflows for freelancers and small businesses."
 },
 {
  "id": "resume",
  "title": "Resume",
  "keywords": "resume cv download one page ats",
  "answer": "His one-page resume is on this page in the Resume section — you can download a copy or copy it as text. It matches this portfolio and is balanced for freelance clients and tech employers."
 },
 {
  "id": "honest-labelling",
  "title": "Honest labelling",
  "keywords": "concept sample real client honest status shipped live",
  "answer": "Concepts, samples and academic projects on this portfolio are labelled honestly as exactly what they are — sample sites are not presented as live clients, and no reviews or results are invented."
 },
 {
  "id": "domain-hosting",
  "title": "Domain and hosting",
  "keywords": "domain hosting launch buy own website setup",
  "answer": "Yes — Ankush guides you through choosing and buying your domain (you own it, in your name) and getting hosting set up, then launches the site on it."
 },
 {
  "id": "project-timeline",
  "title": "Project timeline",
  "keywords": "how long project take time duration weeks landing page",
  "answer": "It depends on scope — a focused landing page is much quicker than a full product interface. Ankush gives a clear timeline before starting, and designs in Figma first so there are no surprises."
 },
 {
  "id": "why-ankush",
  "title": "Why work with Ankush",
  "keywords": "why choose hire different advantage design code one person",
  "answer": "Design + code in one person: Figma to VS Code with no hand-off gaps, so what gets designed is what gets built. Add real retail-operations experience and three working languages, and he designs for how small businesses actually work."
 },
 {
  "id": "ask-ankush",
  "title": "About this assistant",
  "keywords": "assistant chatbot ai ask ankush how work eval tested score",
  "answer": "Ask Ankush is a retrieval assistant built into this portfolio. It answers only from the portfolio's own content — no made-up facts — and says so when something is not here. It was tested on a 50-question eval; the score is shown in this panel."
 },
 {
  "id": "pricing",
  "title": "Pricing",
  "keywords": "price pricing cost charge rate quote budget how much",
  "answer": "Pricing is not listed on this portfolio because it depends on scope — a one-page site and a full product interface are very different jobs. Email thakurankush020@gmail.com with what you need and Ankush will give a clear quote and timeline before starting."
 },
 {
  "id": "projects-overview",
  "title": "Projects overview",
  "keywords": "projects best work portfolio selected case studies show",
  "answer": "Selected work on this portfolio: TallyAisle (inventory app concept), WellQuest (Langara capstone), LoanEase (student finance), StyleConnect (beauty booking), Brunchwood (café landing page), plus Fresh Fades and Leon's Driving School sample websites. Each opens as a full case study — problem, challenges and reasoning, not just screenshots."
 }
];
var STOP = {a:1,an:1,the:1,is:1,are:1,do:1,does:1,did:1,can:1,could:1,when:1,where:1,me:1,my:1,i:1,you:1,your:1,he:1,his:1,him:1,tell:1,about:1,please:1,ankush:1,ankushs:1,of:1,to:1,in:1,on:1,for:1,and:1,or:1,with:1,any:1,some:1,give:1,show:1,know:1};
var SYN = {job:"work role",jobs:"work role",hiring:"hire",hire:"available",email:"contact",reach:"contact",phone:"contact",college:"education langara",degree:"education",studied:"education",study:"education",skills:"tools",skill:"tools",software:"tools",price:"cost",pricing:"cost",cost:"",charge:"cost",salary:"",wage:"",experience:"work",worked:"work",projects:"project",apps:"app",websites:"website",site:"website",sites:"website",built:"build",builds:"build",designer:"design",developer:"development",coding:"code",languages:"language",speak:"language",speaks:"language",available:"availability",availability:"available",cv:"resume",download:"resume",real:"honest",client:"sample",clients:"sample",launched:"status",live:"status",shipped:"status",time:"timeline long",long:"timeline",fast:"timeline",hosting:"domain",domain:"hosting",barber:"barbershop",barbershop:"barber",driving:"leons",cafe:"brunchwood",coffee:"brunchwood",fitness:"wellquest",nutrition:"wellquest",loan:"loanease",loans:"loanease",scholarship:"loanease",beauty:"styleconnect",booking:"styleconnect",inventory:"tallyaisle",stock:"tallyaisle",counting:"tallyaisle",count:"tallyaisle",youtube:"channel",instagram:"quiet theory",brand:"ordivo",accessories:"ordivo",retail:"chevron",store:"chevron tallyaisle",supervisor:"chevron retail",team:"wellquest chevron",capstone:"wellquest langara",coaches:"wellquest coach",coach:"wellquest",redesign:"services website",shop:"services website",remote:"availability",motion:"tools after effects",best:"projects overview",price:"pricing",pricing:"pricing",cost:"pricing",charge:"pricing",assistant:"ask",chatbot:"ask assistant",ai:"ask assistant workflows"};
var PRIVATE = ["salary","wage","phone number","home address","address","passport","visa","pr status","permanent resident","immigration","debt","credit card","bank","age","date of birth","born","family","girlfriend","wife","religion","caste"];
function tokens(text){
  var raw = String(text||"").toLowerCase().replace(/[^a-z0-9\s]/g," ").split(/\s+/).filter(Boolean);
  var out=[];
  raw.forEach(function(w){
    if(STOP[w]) return;
    out.push(w);
    if(SYN[w]) SYN[w].split(" ").forEach(function(s){ if(s && !STOP[s]) out.push(s); });
  });
  return out;
}
function ask(question){
  var q = String(question||"").toLowerCase();
  for(var i=0;i<PRIVATE.length;i++){
    var qp=" "+q.replace(/[^a-z0-9]+/g," ")+" "; if(qp.indexOf(" "+PRIVATE[i]+" ")!==-1){
      return {answer:"That is not something Ankush shares on his portfolio. For anything personal or specific, email him at thakurankush020@gmail.com.", source:null, refused:true, score:0};
    }
  }
  if(q.indexOf("who is")!==-1 || q.indexOf("kaun hai")!==-1 || (q.indexOf("what does")!==-1 && q.indexOf(" do")!==-1)){ var w0=KNOWLEDGE[0]; return {answer:w0.answer, source:w0.title, refused:false, score:8}; }
  var qt = tokens(question);
  if(!qt.length && q.indexOf("ankush")!==-1){ var w=KNOWLEDGE[0]; return {answer:w.answer, source:w.title, refused:false, score:4}; }
  if(!qt.length) return {answer:"Ask me about Ankush's projects, tools, services, education or availability.", source:null, refused:true, score:0};
  var best=null, bestScore=0;
  KNOWLEDGE.forEach(function(chunk){
    var titleT = tokens(chunk.title), keyT = tokens(chunk.keywords), ansT = tokens(chunk.answer);
    var score=0;
    qt.forEach(function(w){
      if(titleT.indexOf(w)!==-1) score+=4;
      if(keyT.indexOf(w)!==-1) score+=3;
      if(ansT.indexOf(w)!==-1) score+=1;
    });
    if(score>bestScore){ bestScore=score; best=chunk; }
  });
  if(!best || bestScore < 4){
    return {answer:"That is not covered in Ankush's portfolio, so I will not guess. Try asking about his projects, tools, services or availability — or email thakurankush020@gmail.com.", source:null, refused:true, score:bestScore};
  }
  return {answer:best.answer, source:best.title, refused:false, score:bestScore};
}
var api={ask:ask, KNOWLEDGE:KNOWLEDGE};
if(typeof module!=="undefined" && module.exports) module.exports=api;
root.AskAnkush=api;
})(typeof window!=="undefined"?window:globalThis);


;

(function(){
  var fab=document.getElementById("askFab"),panel=document.getElementById("askPanel"),
      msgs=document.getElementById("askMsgs"),form=document.getElementById("askForm"),
      input=document.getElementById("askInput"),closeBtn=document.getElementById("askClose");
  function addMsg(text,who,source){
    var d=document.createElement("div");d.className="ask-msg "+who;d.textContent=text;
    if(source){var s=document.createElement("span");s.className="ask-src";s.textContent="Source: "+source;d.appendChild(s);}
    msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;
  }
  function answer(q){
    q=(q||"").trim();if(!q)return;
    addMsg(q,"user");
    var r=window.AskAnkush.ask(q);
    addMsg(r.answer,"bot",r.refused?null:r.source);
  }
  function open(){panel.hidden=false;fab.setAttribute("aria-expanded","true");input.focus();}
  function close(){panel.hidden=true;fab.setAttribute("aria-expanded","false");fab.focus();}
  fab.addEventListener("click",function(){panel.hidden?open():close();});
  closeBtn.addEventListener("click",close);
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!panel.hidden)close();});
  form.addEventListener("submit",function(e){e.preventDefault();answer(input.value);input.value="";input.focus();});
  panel.querySelectorAll("[data-ask]").forEach(function(chip){
    chip.addEventListener("click",function(){answer(chip.getAttribute("data-ask"));input.focus();});
  });
})();
