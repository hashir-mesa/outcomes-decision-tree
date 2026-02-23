
const ALUMNI_DATA = [
  {"name":"Vaibhav Soni","post_role":"Director - Sales","role_family":"sales","post_company":"Cashflo","startup_stage":"mid","sector":"FinTech","yoe":5.0,"pre_industry":"sales","pre_company":"Saas","pre_sal_band":"25-50","pre_sal_label":"₹25L–₹50L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":55,"linkedin":"http://www.linkedin.com/in/hivaibhav"},
  {"name":"Sanchit Madhura","post_role":"Chief of Staff","role_family":"generalist","post_company":"Epigamia","startup_stage":"mid","sector":"Food & Beverage","yoe":8.0,"pre_industry":"other","pre_company":"Social Impact","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":190,"linkedin":"https://www.linkedin.com/in/sanchitmadhura"},
  {"name":"Aveek Pal","post_role":"Founder's Office","role_family":"generalist","post_company":"Stealth","startup_stage":"early","sector":"ConsumerTech","yoe":8.0,"pre_industry":"tech","pre_company":"Information Technology","pre_sal_band":"15-25","pre_sal_label":"₹15L–₹25L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":59,"linkedin":"https://www.linkedin.com/in/aveek-pal/"},
  {"name":"Arvind Girish","post_role":"Product Strategist (Generalist)","role_family":"generalist","post_company":"Nugget by Zomato","startup_stage":"late","sector":"SaaS","yoe":7.0,"pre_industry":"tech","pre_company":"Saas","pre_sal_band":"15-25","pre_sal_label":"₹15L–₹25L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":84,"linkedin":"https://www.linkedin.com/in/arvind-girish/"},
  {"name":"Adarsh Iyer","post_role":"Founder's Office - Growth","role_family":"generalist","post_company":"Culture Circle","startup_stage":"early","sector":"Ecomm & Marketplace","yoe":3.0,"pre_industry":"other","pre_company":"Food & Beverage","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":254,"linkedin":"https://in.linkedin.com/in/adarsh-iyer-845223166"},
  {"name":"Dhruv Bhalla","post_role":"Strategy","role_family":"generalist","post_company":"Bourntec","startup_stage":"early","sector":"AI/Tech","yoe":6.5,"pre_industry":"finance","pre_company":"Finance & Fintech","pre_sal_band":"15-25","pre_sal_label":"₹15L–₹25L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":45,"linkedin":"https://www.linkedin.com/in/dhruv-bhalla-cfa-376ba2139/"},
  {"name":"Shanmuga Durai","post_role":"AI Product Manager","role_family":"product","post_company":"GobbleCube","startup_stage":"early","sector":"SaaS","yoe":5.0,"pre_industry":"other","pre_company":"Education","pre_sal_band":"15-25","pre_sal_label":"₹15L–₹25L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":76,"linkedin":"https://www.linkedin.com/in/shanmuga-durai"},
  {"name":"Anamika M P","post_role":"Product Manager","role_family":"product","post_company":"Nivi Health","startup_stage":"early","sector":"HealthTech","yoe":2.5,"pre_industry":"sales","pre_company":"Healthtech","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":131,"linkedin":"https://www.linkedin.com/in/anamikamp"},
  {"name":"Chaitanya Sawhney","post_role":"EIR, Founder's Office","role_family":"generalist","post_company":"NOTO","startup_stage":"early","sector":"Food & Beverage","yoe":6.0,"pre_industry":"other","pre_company":"Real Estate","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":257,"linkedin":"https://www.linkedin.com/in/chaitanya-sawhney/"},
  {"name":"Kirti Kalra","post_role":"Marketing Manager","role_family":"growth","post_company":"Zime","startup_stage":"early","sector":"AI/Tech","yoe":2.0,"pre_industry":"marketing","pre_company":"Saas","pre_sal_band":"15-25","pre_sal_label":"₹15L–₹25L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":65,"linkedin":"https://www.linkedin.com/in/kirti-kalra-96890b199/"},
  {"name":"Shivam Goenka","post_role":"Founder's Office","role_family":"generalist","post_company":"Zamp","startup_stage":"early","sector":"FinTech","yoe":2.0,"pre_industry":"finance","pre_company":"Finance & Fintech","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":184,"linkedin":"https://www.linkedin.com/in/shivamgoenka/"},
  {"name":"Harsh Vaidya","post_role":"Category Lead","role_family":"generalist","post_company":"Firstclub","startup_stage":"early","sector":"ConsumerTech","yoe":5.0,"pre_industry":"sales","pre_company":"Food & Beverage","pre_sal_band":"15-25","pre_sal_label":"₹15L–₹25L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":64,"linkedin":"https://www.linkedin.com/in/harsh-vaidya-b3ab6512b"},
  {"name":"Tushar Nain","post_role":"Product Manager","role_family":"product","post_company":"Grapevine","startup_stage":"early","sector":"AI/Tech","yoe":2.0,"pre_industry":"sales","pre_company":"Information Technology","pre_sal_band":"15-25","pre_sal_label":"₹15L–₹25L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":72,"linkedin":"https://www.linkedin.com/in/tusharnain/"},
  {"name":"Richa Pherwani","post_role":"Marketing Lead","role_family":"growth","post_company":"Comet","startup_stage":"early","sector":"Ecomm & Marketplace","yoe":3.0,"pre_industry":"marketing","pre_company":"Marketing & Media","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":131,"linkedin":"https://www.linkedin.com/in/richa-pherwani"},
  {"name":"Poojitha Rachuri","post_role":"AI Product Manager","role_family":"product","post_company":"Vedantu","startup_stage":"late","sector":"EdTech","yoe":4.0,"pre_industry":"tech","pre_company":"Information Technology","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":186,"linkedin":"https://www.linkedin.com/in/poojitha-rachuri-851b3b130"},
  {"name":"Mohit Chhabra","post_role":"EIR","role_family":"generalist","post_company":"Iterator","startup_stage":"early","sector":"SaaS","yoe":2.5,"pre_industry":"tech","pre_company":"Healthtech","pre_sal_band":"15-25","pre_sal_label":"₹15L–₹25L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":18,"linkedin":"https://www.linkedin.com/in/mohit-chhabra-780823152"},
  {"name":"Sidharth Sekhar","post_role":"AGM – Strategic Partnerships","role_family":"sales","post_company":"Fitsol","startup_stage":"early","sector":"CleanTech & EV","yoe":4.5,"pre_industry":"other","pre_company":"ClimateTech","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":222,"linkedin":"https://www.linkedin.com/in/sidharth-sekhar"},
  {"name":"Adwait Powale","post_role":"Sr. Account Manager","role_family":"sales","post_company":"RevSpot","startup_stage":"early","sector":"SaaS","yoe":3.5,"pre_industry":"sales","pre_company":"Education","pre_sal_band":"15-25","pre_sal_label":"₹15L–₹25L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":65,"linkedin":"https://www.linkedin.com/in/adwait-powale-82b764160/"},
  {"name":"Harsh Bijarnia","post_role":"GTM Engineer","role_family":"sales","post_company":"Zuddl","startup_stage":"early","sector":"SaaS","yoe":4.8,"pre_industry":"other","pre_company":"Consulting","pre_sal_band":"15-25","pre_sal_label":"₹15L–₹25L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":51,"linkedin":"https://www.linkedin.com/in/harsh-bijarnia/"},
  {"name":"Anuranjita Pathak","post_role":"EiR","role_family":"generalist","post_company":"Iterator","startup_stage":"early","sector":"SaaS","yoe":2.0,"pre_industry":"other","pre_company":"Marketing & Media","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":614,"linkedin":"https://www.linkedin.com/in/anuranjita-pathak-5a42761a1"},
  {"name":"Nikunj Agarwal","post_role":"Associate - PMO","role_family":"generalist","post_company":"ApnaKlub","startup_stage":"early","sector":"Ecomm & Marketplace","yoe":3.0,"pre_industry":"marketing","pre_company":"Hospitality","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":222,"linkedin":"https://www.linkedin.com/in/nikunjagarwal1419/"},
  {"name":"Rishabh Bansal","post_role":"Chief of Staff","role_family":"generalist","post_company":"Mugafi","startup_stage":"early","sector":"Gaming/Entertainment","yoe":4.0,"pre_industry":"other","pre_company":"Consumer Tech","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":74,"linkedin":"https://www.linkedin.com/in/rishabh-bansal-75814913a/"},
  {"name":"Naval Bansal","post_role":"GTM Manager","role_family":"generalist","post_company":"GobbleCube","startup_stage":"early","sector":"SaaS","yoe":3.5,"pre_industry":"sales","pre_company":"Saas","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":92,"linkedin":"https://www.linkedin.com/in/naval-bansal-99000/"},
  {"name":"Nevin Philip Koshy","post_role":"DGM – Strategy","role_family":"generalist","post_company":"Flow Realty India","startup_stage":"early","sector":"PropTech & Real Estate","yoe":3.0,"pre_industry":"strategy","pre_company":"ClimateTech","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":209,"linkedin":"https://www.linkedin.com/in/nevinphilipkoshy"},
  {"name":"Nikunj Yadav","post_role":"Supply and Operations Manager","role_family":"generalist","post_company":"Atomgrid","startup_stage":"early","sector":"Manufacturing","yoe":4.0,"pre_industry":"strategy","pre_company":"Food & Beverage","pre_sal_band":"15-25","pre_sal_label":"₹15L–₹25L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":57,"linkedin":"https://www.linkedin.com/in/nikunj-yadav-279baa141"},
  {"name":"Sagar Mohanty","post_role":"Business Analyst","role_family":"generalist","post_company":"Bourntec","startup_stage":"early","sector":"AI/Tech","yoe":7.0,"pre_industry":"strategy","pre_company":"Social Impact","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":150,"linkedin":"https://www.linkedin.com/in/sagarmohanty95/"},
  {"name":"Roshni Tiwari","post_role":"Associate Strategy","role_family":"generalist","post_company":"Interface AI","startup_stage":"mid","sector":"AI/Tech","yoe":3.0,"pre_industry":"other","pre_company":"Information Technology","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":125,"linkedin":"http://www.linkedin.com/in/roshni-tiwari/"},
  {"name":"Vedansh Chopra","post_role":"Founders Office - Growth","role_family":"growth","post_company":"Qila Games","startup_stage":"early","sector":"Gaming/Entertainment","yoe":5.0,"pre_industry":"other","pre_company":"Consumer Tech","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":106,"linkedin":"https://www.linkedin.com/in/vedanshchopra1"},
  {"name":"Pratishtha Budhiraja","post_role":"Founder's Office - Growth","role_family":"generalist","post_company":"FamApp","startup_stage":"early","sector":"FinTech","yoe":4.0,"pre_industry":"marketing","pre_company":"Marketing & Media","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":206,"linkedin":"https://www.linkedin.com/in/pratishtha-budhiraja"},
  {"name":"Khalid Matto","post_role":"Leadership Fellow - Founder's Office","role_family":"generalist","post_company":"SmartWinnr","startup_stage":"early","sector":"SaaS","yoe":3.1,"pre_industry":"strategy","pre_company":"Information Technology","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":288,"linkedin":"https://www.linkedin.com/in/khalidmatto/"},
  {"name":"Yash Pesswani","post_role":"Strategic Management Initiative","role_family":"generalist","post_company":"Epigamia","startup_stage":"mid","sector":"Food & Beverage","yoe":2.0,"pre_industry":"sales","pre_company":"Real Estate","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":140,"linkedin":"https://www.linkedin.com/in/yashpesswani/"},
  {"name":"Priyanka Somani","post_role":"Program Manager","role_family":"generalist","post_company":"Firstclub","startup_stage":"early","sector":"ConsumerTech","yoe":2.8,"pre_industry":"other","pre_company":"Finance & Fintech","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":176,"linkedin":"https://www.linkedin.com/in/priyankavsomani/"},
  {"name":"Abhay Maiya","post_role":"Account Manager","role_family":"sales","post_company":"RevSpot","startup_stage":"early","sector":"SaaS","yoe":1.0,"pre_industry":"finance","pre_company":"Finance & Fintech","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":480,"linkedin":"https://www.linkedin.com/in/abhay-maiya-645784205"},
  {"name":"Krishna Punjabi","post_role":"Founder's Office","role_family":"generalist","post_company":"Citykart","startup_stage":"mid","sector":"Ecomm & Marketplace","yoe":3.0,"pre_industry":"other","pre_company":"Food & Beverage","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":161,"linkedin":"https://www.linkedin.com/in/krishna-punjabi-6223b0116/"},
  {"name":"Santosh Arava","post_role":"Head of BTL","role_family":"growth","post_company":"Ferty9","startup_stage":"early","sector":"HealthTech","yoe":6.5,"pre_industry":"sales","pre_company":"Consumer Tech","pre_sal_band":"15-25","pre_sal_label":"₹15L–₹25L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":53,"linkedin":"https://www.linkedin.com/in/arava-santosh-63533b103/"},
  {"name":"Raakesh R R","post_role":"MD's Office – Strategy","role_family":"generalist","post_company":"Yuma Energy","startup_stage":"early","sector":"CleanTech & EV","yoe":3.5,"pre_industry":"tech","pre_company":"Consumer Tech","pre_sal_band":"15-25","pre_sal_label":"₹15L–₹25L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":47,"linkedin":"https://www.linkedin.com/in/raakesh-rr-87070695/"},
  {"name":"Navya Regode","post_role":"Associate Product Manager","role_family":"product","post_company":"Farmart","startup_stage":"mid","sector":"Ecomm & Marketplace","yoe":4.5,"pre_industry":"other","pre_company":"Marketing & Media","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":145,"linkedin":"https://www.linkedin.com/in/navya-regode/"},
  {"name":"Hridya George","post_role":"EIR (CEO's Office)","role_family":"generalist","post_company":"GoStops","startup_stage":"early","sector":"ConsumerTech","yoe":3.9,"pre_industry":"other","pre_company":"Finance & Fintech","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":61,"linkedin":"https://www.linkedin.com/in/hridya-george-6265b3130"},
  {"name":"Rakshita Vishakh","post_role":"Chief of Staff","role_family":"sales","post_company":"Peak Growth Studio","startup_stage":"early","sector":"Business Consulting","yoe":6.0,"pre_industry":"marketing","pre_company":"Education","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":193,"linkedin":"https://www.linkedin.com/in/rakshita-vishakh-484891134/"},
  {"name":"Shubham Kumar","post_role":"Associate Product Manager","role_family":"product","post_company":"Sprinklr","startup_stage":"late","sector":"AI/Tech","yoe":3.0,"pre_industry":"other","pre_company":"Consumer Tech","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":90,"linkedin":"https://www.linkedin.com/in/shubham-kumar-mesa/"},
  {"name":"Tejaswi Bajaj","post_role":"Business Manager","role_family":"generalist","post_company":"Lokal","startup_stage":"mid","sector":"HRTech","yoe":1.0,"pre_industry":"tech","pre_company":"Information Technology","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":120,"linkedin":"https://www.linkedin.com/in/tejaswi-bajaj-478922281"},
  {"name":"Purnima Chowdary","post_role":"Growth Manager","role_family":"generalist","post_company":"GobbleCube","startup_stage":"early","sector":"SaaS","yoe":3.0,"pre_industry":"finance","pre_company":"Consulting","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":335,"linkedin":"https://www.linkedin.com/in/purnima-chowdary-l-861648102/"},
  {"name":"Nikhil Nambiar","post_role":"Key Account Manager","role_family":"generalist","post_company":"The Whole Truth Foods","startup_stage":"mid","sector":"Food & Beverage","yoe":4.9,"pre_industry":"other","pre_company":"Saas","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":226,"linkedin":"https://www.linkedin.com/in/nikhil-nambiar-040958169"},
  {"name":"Nishka Grover","post_role":"Business Program Manager","role_family":"generalist","post_company":"Scimplify","startup_stage":"mid","sector":"Manufacturing","yoe":2.0,"pre_industry":"other","pre_company":"Retail & Supply Chain","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":254,"linkedin":"https://www.linkedin.com/in/nishka-grover-b0951719b/"},
  {"name":"Akshay Joshi","post_role":"Program Manager","role_family":"generalist","post_company":"Jumbotail","startup_stage":"mid","sector":"Ecomm & Marketplace","yoe":2.0,"pre_industry":"strategy","pre_company":"","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":234,"linkedin":"https://www.linkedin.com/in/akshay-joshi-00697b178"},
  {"name":"Dhairya D","post_role":"Founder's Office","role_family":"generalist","post_company":"FinRight Technologies","startup_stage":"early","sector":"FinTech","yoe":2.5,"pre_industry":"other","pre_company":"Consulting","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":75,"linkedin":"https://www.linkedin.com/in/dhairya-dedhia-74ba54147"},
  {"name":"Shlok Sanwaria","post_role":"Senior Founders Office Associate","role_family":"generalist","post_company":"Longivitate","startup_stage":"early","sector":"Ecomm & Marketplace","yoe":5.0,"pre_industry":"other","pre_company":"Food & Beverage","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"25-50","post_sal_label":"₹25L–₹50L","jump_pct":372,"linkedin":"https://www.linkedin.com/in/shloksanwaria/"},
  {"name":"Yuvraj Jain","post_role":"Design & Collections","role_family":"generalist","post_company":"Longivitate","startup_stage":"early","sector":"Ecomm & Marketplace","yoe":1.0,"pre_industry":"other","pre_company":"Marketing & Media","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":400,"linkedin":"https://www.linkedin.com/in/yuvraj-jain-11102000/"},
  {"name":"Vishnu R","post_role":"Business Program Manager","role_family":"generalist","post_company":"Scimplify","startup_stage":"mid","sector":"Manufacturing","yoe":3.0,"pre_industry":"tech","pre_company":"Information Technology","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":246,"linkedin":"https://www.linkedin.com/in/r-vishnu-rv"},
  {"name":"Aradhya Jain","post_role":"SDR","role_family":"sales","post_company":"Konafin","startup_stage":"early","sector":"AI/Tech","yoe":1.0,"pre_industry":"marketing","pre_company":"Consulting","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":233,"linkedin":"http://linkedin.com/in/aradhya-jain-09196b207"},
  {"name":"Atishay Nijhawan","post_role":"Senior Manager - Founder's Office","role_family":"generalist","post_company":"Blue Tokai Coffee","startup_stage":"mid","sector":"Food & Beverage","yoe":4.5,"pre_industry":"sales","pre_company":"Food & Beverage","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":100,"linkedin":"https://www.linkedin.com/in/atishay-nijhawan-3430a3147/"},
  {"name":"Bhavya Dhamecha","post_role":"Growth Marketing Specialist","role_family":"growth","post_company":"Lokal","startup_stage":"mid","sector":"HRTech","yoe":1.0,"pre_industry":"marketing","pre_company":"Marketing & Media","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":230,"linkedin":"https://www.linkedin.com/in/bhavya-dhamecha-b2913718b"},
  {"name":"Dhruv Kumar","post_role":"Program Manager","role_family":"generalist","post_company":"Snabbit","startup_stage":"mid","sector":"ConsumerTech","yoe":2.5,"pre_industry":"other","pre_company":"Food & Beverage","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":167,"linkedin":"https://www.linkedin.com/in/dhruv-kumar-1m/"},
  {"name":"Karuna Aggarwal","post_role":"Founder's Office","role_family":"generalist","post_company":"Sherlock AI","startup_stage":"early","sector":"AI/Tech","yoe":3.0,"pre_industry":"sales","pre_company":"Hospitality","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":135,"linkedin":"https://www.linkedin.com/in/karuna-aggarwal-bb9984165"},
  {"name":"Prithvi Patil","post_role":"Problem Solver","role_family":"generalist","post_company":"Snabbit","startup_stage":"mid","sector":"ConsumerTech","yoe":4.0,"pre_industry":"sales","pre_company":"Retail & Supply Chain","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":154,"linkedin":"https://www.linkedin.com/in/prithvipatill/"},
  {"name":"Priyanka Agrawal","post_role":"Assistant Manager","role_family":"generalist","post_company":"Slice","startup_stage":"mid","sector":"FinTech","yoe":2.9,"pre_industry":"finance","pre_company":"Finance & Fintech","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":53,"linkedin":"https://www.linkedin.com/in/priyanka-agrawal-5a925317b"},
  {"name":"Priyanshi Agarwal","post_role":"Director's Office","role_family":"generalist","post_company":"TETR College of Business","startup_stage":"early","sector":"EdTech","yoe":0.5,"pre_industry":"sales","pre_company":"Food & Beverage","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":186,"linkedin":"https://www.linkedin.com/in/priyanshiagarwal1300/"},
  {"name":"Shristi Nawlakha","post_role":"Program Manager","role_family":"generalist","post_company":"Snabbit","startup_stage":"mid","sector":"ConsumerTech","yoe":1.8,"pre_industry":"finance","pre_company":"Finance & Fintech","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":376,"linkedin":"https://www.linkedin.com/in/shristinawlakha"},
  {"name":"Tanya Singh","post_role":"Chief of Staff","role_family":"generalist","post_company":"Sid's Farm","startup_stage":"early","sector":"Food & Beverage","yoe":1.5,"pre_industry":"other","pre_company":"Consulting","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":115,"linkedin":"http://linkedin.com/in/singhtanya28"},
  {"name":"Trisha Sidhwani","post_role":"Senior Growth Analyst","role_family":"growth","post_company":"Toddle","startup_stage":"early","sector":"SaaS","yoe":1.8,"pre_industry":"marketing","pre_company":"Finance & Fintech","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":100,"linkedin":"https://www.linkedin.com/in/trisha-sidhwani-392296210/"},
  {"name":"Nihit Jain","post_role":"Manager - Health & Wellness","role_family":"generalist","post_company":"Plum","startup_stage":"early","sector":"FinTech","yoe":4.0,"pre_industry":"other","pre_company":"Marketing & Media","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":132,"linkedin":"http://linkedin.com/in/nihit-jain-"},
  {"name":"Viral Mevada","post_role":"Strategic Project Manager","role_family":"generalist","post_company":"Scimplify","startup_stage":"mid","sector":"Manufacturing","yoe":2.0,"pre_industry":"marketing","pre_company":"Consulting","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":103,"linkedin":"https://www.linkedin.com/in/viral-mevada-5b3431187"},
  {"name":"Ayushi Sanwaria","post_role":"Account Manager","role_family":"sales","post_company":"RevSpot","startup_stage":"early","sector":"SaaS","yoe":1.0,"pre_industry":"finance","pre_company":"Finance & Fintech","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":380,"linkedin":"https://www.linkedin.com/in/Ayushisanwaria2613"},
  {"name":"Aagya Jain","post_role":"Program Manager","role_family":"generalist","post_company":"Curefit","startup_stage":"late","sector":"HealthTech","yoe":2.0,"pre_industry":"other","pre_company":"Consulting","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":219,"linkedin":"https://www.linkedin.com/in/aagya-jain-51a806211"},
  {"name":"Apoorva Gupta","post_role":"EIR","role_family":"generalist","post_company":"GO DESi","startup_stage":"mid","sector":"Food & Beverage","yoe":0.7,"pre_industry":"finance","pre_company":"Finance & Fintech","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":461,"linkedin":"https://www.linkedin.com/in/apoorva-gupta-1039361b0"},
  {"name":"Mitali Gupta","post_role":"Program Manager","role_family":"generalist","post_company":"Maino AI","startup_stage":"early","sector":"AI/Tech","yoe":3.0,"pre_industry":"other","pre_company":"Healthtech","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":74,"linkedin":"https://www.linkedin.com/in/mitaligupta1008"},
  {"name":"Geetansh Popli","post_role":"Investment Analyst","role_family":"vc","post_company":"Titan Capital","startup_stage":"early","sector":"Venture Capital","yoe":2.0,"pre_industry":"finance","pre_company":"Finance & Fintech","pre_sal_band":"sub8","pre_sal_label":"Below ₹8L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":150,"linkedin":"https://www.linkedin.com/in/geetanshpopli/"},
  {"name":"Noor Dhawan","post_role":"Product Manager","role_family":"product","post_company":"10x Impact Labs","startup_stage":"early","sector":"Social Impact","yoe":4.0,"pre_industry":"other","pre_company":"Saas","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":100,"linkedin":"https://www.linkedin.com/in/noor-dhawan-pm"},
  {"name":"Kritika Choudhury","post_role":"Founder's Office","role_family":"generalist","post_company":"Laani","startup_stage":"early","sector":"ConsumerTech","yoe":1.0,"pre_industry":"other","pre_company":"Consumer Tech","pre_sal_band":"8-15","pre_sal_label":"₹8L–₹15L","post_sal_band":"15-25","post_sal_label":"₹15L–₹25L","jump_pct":15,"linkedin":"https://www.linkedin.com/in/kritika-choudhury-b676691bb"}
];

const SAL_ORDER = ['sub8','8-15','15-25','25-50','50plus'];
const answers = {1: null, 2: null, 3: null};

function salDist(a, b) {
  return Math.abs(SAL_ORDER.indexOf(a) - SAL_ORDER.indexOf(b));
}

function getMatches(industry, roleFamily, salBand) {
  const valid = ALUMNI_DATA.filter(a => a.pre_sal_band && a.jump_pct !== null && a.jump_pct > 0);
  const scored = valid.map(a => {
    let score = 0;
    if (a.pre_industry === industry) score += 3;
    if (a.role_family === roleFamily) score += 3;
    const dist = salDist(a.pre_sal_band, salBand);
    score += Math.max(0, 3 - dist);
    return { ...a, score };
  });
  scored.sort((a, b) => b.score - a.score || b.jump_pct - a.jump_pct);
  return scored.slice(0, 3);
}

function selectOpt(el) {
  const q = el.dataset.q;
  document.querySelectorAll(`.option[data-q="${q}"]`).forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  answers[q] = el.dataset.val;
  document.getElementById(`next-${q}`).disabled = false;
}

function goTo(n) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = n === 4 ? 'screen-results' : `screen-${n}`;
  document.getElementById(target).classList.add('active');
  updateProgress(n);
}

function updateProgress(step) {
  const pct = ((step - 1) / 3) * 100;
  document.getElementById('progress').style.width = pct + '%';
  document.querySelectorAll('.step-dot').forEach((dot, i) => {
    dot.classList.remove('active', 'done');
    if (i + 1 < step) dot.classList.add('done');
    if (i + 1 === step) dot.classList.add('active');
  });
}

function showResults() {
  const matches = getMatches(answers[1], answers[2], answers[3]);

  document.getElementById('results-header').innerHTML = `
    <div class="match-badge">${matches.length} alumni matched</div>
    <h1 class="screen-title" style="margin-bottom:6px">People who started where you are</h1>
    <p class="screen-sub" style="margin-bottom:20px">Matched on your background, target role, and salary band.</p>
  `;

  // Collect post salary bands for display
  const postBands = matches.map(a => a.post_sal_label).filter(Boolean);
  const uniquePostBands = [...new Set(postBands)].join(' – ');

  document.getElementById('stats-bar-container').innerHTML = `
    <div class="stats-bar">
      <div class="stat"><div class="stat-val">${matches.length}</div><div class="stat-label">Matching alumni</div></div>
      <div class="stat-divider"></div>
      <div class="stat"><div class="stat-val" style="font-size:18px">${uniquePostBands || '₹15L–₹50L'}</div><div class="stat-label">Post-Mesa salary range (matched profiles)</div></div>
    </div>
  `;

  document.getElementById('alumni-cards').innerHTML = matches.map(a => {
    const li = a.linkedin ? `<a class="alumni-linkedin" href="${a.linkedin.startsWith('http')?a.linkedin:'https://'+a.linkedin}" target="_blank">LinkedIn ↗</a>` : '';

    const yoeTag = a.yoe ? `<span class="tag tag-yoe">${a.yoe} yrs exp</span>` : '';
    const preIndustryLabel = a.pre_industry.charAt(0).toUpperCase()+a.pre_industry.slice(1);
    return `
      <div class="alumni-card">
        <div class="alumni-top">
          <div class="alumni-name">${a.name}</div>
          ${li}
        </div>
        <div class="journey">
          <div>
            <div class="journey-label">Before Mesa</div>
            <div class="journey-role">${preIndustryLabel} background</div>
            <div class="journey-company">${a.pre_company || '—'}</div>
            ${a.pre_sal_label ? `<span class="journey-sal">${a.pre_sal_label}</span>` : ''}
          </div>
          <div class="journey-arrow">→</div>
          <div>
            <div class="journey-label">After Mesa</div>
            <div class="journey-role">${a.post_role}</div>
            <div class="journey-company">${a.post_company}</div>
            ${a.post_sal_label ? `<span class="journey-sal">${a.post_sal_label}</span>` : ''}
          </div>
        </div>
        <div class="tags">
          <span class="tag tag-sector">${a.sector}</span>
          <span class="tag tag-stage">${a.startup_stage.charAt(0).toUpperCase()+a.startup_stage.slice(1)}-stage startup</span>
          ${yoeTag}
        </div>
      </div>`;
  }).join('');

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-results').classList.add('active');
  document.getElementById('progress').style.width = '100%';
  document.querySelectorAll('.step-dot').forEach(d => { d.classList.remove('active'); d.classList.add('done'); });
}

function restart() {
  answers[1]=null; answers[2]=null; answers[3]=null;
  document.querySelectorAll('.option').forEach(o => o.classList.remove('selected'));
  ['next-1','next-2','next-3'].forEach(id => document.getElementById(id).disabled=true);
  goTo(1);
}
