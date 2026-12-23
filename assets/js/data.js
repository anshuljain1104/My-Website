// EDIT THIS FILE to update the site.
const SITE={email:"",phone:"",linkedin:"",github:""};
const TOPICS={
"Meta Ads & Performance":"Meta Ads Manager,Facebook Advertising,Instagram Advertising,Campaign Objectives,Awareness,Traffic,Engagement,Leads,Sales,Audience Targeting,Custom Audiences,Lookalike Audiences,Retargeting,A/B Testing,Budget Optimization,ROAS,CPA,CPL,CTR,CPC,CPM,Conversion Rate",
"SEO":"SEO Fundamentals,On-Page SEO,Off-Page SEO,Technical SEO,Keyword Research,Search Intent,Meta Titles and Descriptions,Header Tags,Internal and External Linking,DoFollow and NoFollow Links,Backlinks,XML Sitemap,Robots.txt,Google Search Console,Indexing and Crawling,Website Audits",
"SEM & Google Ads":"Google Ads Fundamentals,Search Campaigns,Display Campaigns,Shopping Campaigns,Keyword Targeting,Keyword Match Types,CPC / CPM / CTR,Quality Score,Ad Rank,Bidding Strategies,Conversion Tracking,Campaign Optimization",
"Social Media":"Facebook Marketing,Instagram Marketing,LinkedIn Marketing,Content Strategy,Organic Reach,Engagement,Content Calendars,Social Media Analytics,Audience Growth",
"Analytics & Tracking":"Google Analytics 4,Google Tag Manager,Google Tag,Meta Pixel,Tracking Tags,Events,Triggers,Variables,Data Layer Basics,Custom HTML Tags,Page View Tracking,Button Click Tracking,Form Submission Tracking,Conversion Tracking,GTM Preview Mode,Tag Assistant",
"E-Commerce":"E-Commerce Marketing,Google Merchant Center,Product Feed,Shopping Ads,Product Listings,Product Page Optimization,Conversion Rate Optimization,Customer Acquisition,Retargeting,Sales Funnel"};
// name, definition, first input, value, second input, value, multiplier, unit
const METRICS=[
["CPC","Cost per click: spend ÷ clicks","Spend ₹",1000,"Clicks",200,1,"₹"],
["CPM","Cost per 1,000 impressions: spend ÷ impressions × 1,000","Spend ₹",1000,"Impressions",20000,1000,"₹"],
["CTR","Click-through rate: clicks ÷ impressions × 100","Clicks",200,"Impressions",10000,100,"%"],
["CPA","Cost per acquisition: spend ÷ acquisitions","Spend ₹",5000,"Acquisitions",25,1,"₹"],
["CPL","Cost per lead: spend ÷ leads","Spend ₹",3000,"Leads",60,1,"₹"],
["ROAS","Return on ad spend: ad revenue ÷ ad spend","Revenue ₹",20000,"Ad spend ₹",5000,1,"×"],
["ROI","Return on investment: net profit ÷ cost × 100","Net profit ₹",4000,"Cost ₹",10000,100,"%"],
["Conversion Rate","Conversions ÷ visits × 100","Conversions",30,"Visits",1000,100,"%"],
["Reach","Unique people who saw content. Estimate: impressions ÷ average frequency","Impressions",10000,"Frequency",2,1,""],
["Impressions","Total times content was shown: reach × frequency","Reach",5000,"Frequency",2,"x",""],
["Engagement Rate","Engagements ÷ reach × 100 (some teams divide by followers)","Engagements",250,"Reach",5000,100,"%"]];
// name, description, simpleicons slug
const TOOLS=[["Google Ads","Search, display and shopping ads","googleads"],["Google Analytics 4","Website and event analytics","googleanalytics"],["Google Tag Manager","Manage tracking tags","googletagmanager"],["Google Search Console","Search performance and indexing","googlesearchconsole"],["Google Merchant Center","Product feeds","googlemerchantcenter"],["Meta Ads Manager","Create and measure ads","meta"],["Meta Business Suite","Manage pages and posts","meta"],["Meta Pixel","Website event tracking","meta"],["Canva","Marketing creatives","canva"],["WordPress","Websites and product pages","wordpress"],["ChatGPT","Research and drafting","openai"],["Gemini","Research and ideas","googlegemini"],["Claude","Writing and analysis","claude"]];
// [milestone, status e.g. "Done" or "In progress"]
const JOURNEY=["Understanding Digital Marketing fundamentals","Learning SEO and SEM","Exploring Google Ads","Learning Meta Ads and campaign structures","Understanding performance marketing metrics","Setting up Google Tag Manager","Implementing Google Analytics 4 and Meta Pixel","Learning event and conversion tracking","Exploring e-commerce marketing","Building practical marketing projects"].map(t=>[t,""]);
const SKILLS={"Microsoft Excel":"VLOOKUP, XLOOKUP, INDEX-MATCH, Pivot Tables, IF, IFS, FILTER, COUNTIF, SUMIF, SUMIFS, Data Cleaning, Analysis and Dashboards","Power BI":"Data Visualization, Dashboard Creation, Reporting, Analytics Fundamentals","Human Resources":"Talent Acquisition, Recruitment, Sourcing, Screening, Interview Coordination, HR Operations, ATS, HR Analytics","Business & Operations":"Operations Support, Product Management, Project Coordination, Business Communication","AI Tools":"ChatGPT, Gemini, Claude"};
// To finish a project: fill desc, tools, image, github, live and change status.
const P=(title,type,status,desc="Details to be added.",tools="")=>({title,type,status,desc,tools,image:"",github:"",live:""});
const PROJECTS=[P("HR Analytics Dashboard","HR & Data","Existing"),P("ABC Healthcare – Leads Flow Dashboard","HR & Data","Existing"),P("Personal Portfolio Website","Web","Existing","This website.","HTML, CSS, JavaScript"),
...["SEO Website Audit","Google Ads Campaign Analysis","Meta Ads Campaign Analysis","Google Tag Manager Implementation","GA4 Tracking Setup","Meta Pixel Implementation","Conversion Tracking","E-Commerce Marketing Strategy"].map(t=>P(t,"Digital Marketing","Planned","Planned practice project. No results yet."))];
const CERTS=["Advanced HRM – Udemy","Talent Acquisition: Planning, Recruiting & Onboarding","Payroll Accounting with Excel Dashboards","Excel Data Analysis, Statistics & Dashboard","NextInHR – ATS & Talent Acquisition Expert","GE Aerospace HR Job Simulation – Forage","Power BI Job Simulation – Forage"].map(name=>({name,image:"",verify:""}));
