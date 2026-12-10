const NOTES = [
 {
  "start": 0,
  "end": 60,
  "cue": "",
  "html": "<p>Hello, and thank you for joining. I’m Mahalingam, from the solutions team at InApp.<\/p><p>Most of us have sat through a great demo of something that never went live. Today is about why that happens, and what it takes to get past it.<\/p><p>I’ll show you what you would have in your hands at the end of a sprint, using a real example. Near the end I’ll explain how two organisations can have a Foundry Sprint on us. Please drop questions in the chat as we go; I’ve kept time for them.<\/p>"
 },
 {
  "start": 60,
  "end": 60,
  "cue": "",
  "html": "<p>First, why great ideas so often never reach production.<\/p>"
 },
 {
  "start": 60,
  "end": 120,
  "cue": "",
  "html": "<p>Let’s start with an uncomfortable number. Gartner found that at least half of generative AI projects were abandoned after the proof of concept by the end of 2025.<\/p><p>Notice where they stopped. These ideas got funded. Somebody built something, and somebody saw it work. They stopped in the gap between “that’s impressive” and “we run our business on it”.<\/p><p>And that gap is older than AI. If you have ever had a pilot that everybody liked and nobody owned, you have been in it.<\/p>"
 },
 {
  "start": 120,
  "end": 210.0,
  "cue": "<b>Pause<\/b> for about 15 seconds and read out two or three answers.",
  "html": "<p>In our experience, ideas get stuck in four places.<\/p><p>First, the need. The team builds exactly what was asked for, and the problem is still there.<\/p><p>Second, the wait. If it takes months before anyone can touch something, the sponsor has moved on by the time it arrives.<\/p><p>Third, the demo itself. It was built to impress, so access control, security and audit were all left for later. Later turns out to be a rebuild.<\/p><p>And fourth, the handover. The only people who understand it are the people who built it.<\/p><p>Have a think about which of these stopped your last good idea. If you’re happy to share, put the number in the chat: one, two, three or four.<\/p>"
 },
 {
  "start": 210.0,
  "end": 300.0,
  "cue": "",
  "html": "<p>Let me stay on the first one, because it is the most expensive.<\/p><p>Here are two ways to ask for the same thing. “Add a stock report to the home page.” A good team will give you precisely that. A report, beautifully made.<\/p><p>Now the second. “Store managers should know what will run out before it does.”<\/p><p>That changes the conversation. Perhaps it’s an alert on a phone. Perhaps it goes to the person who places the order. Perhaps nobody needs to open a report at all. And you can tell whether it worked, because either they knew in time or they didn’t.<\/p><p>A perfect answer to the wrong question is still the wrong answer. So we start with the result you need.<\/p>"
 },
 {
  "start": 300.0,
  "end": 300.0,
  "cue": "",
  "html": "<p>Which brings us to Foundry itself.<\/p>"
 },
 {
  "start": 300.0,
  "end": 330.0,
  "cue": "",
  "html": "<p>So, what is InApp Foundry?<\/p><p>It is a dedicated team that turns a business intent into a working model. And we plan it as a five-day sprint.<\/p><p>The team is small: someone leading the conversation with you, an architect, and developers. The team has an established way of working, so your time goes into your problem.<\/p><p>AI does a great deal of the translating and building. People make the decisions.<\/p>"
 },
 {
  "start": 330.0,
  "end": 420.0,
  "cue": "",
  "html": "<p>Here is how we work with you.<\/p><p>We define the requirements with you, in your own words. Our team designs and builds, with its own reviews along the way. And then you evaluate a working model, and decide what happens next.<\/p><p>And look at the band underneath. AI helps us move quickly, and people stay in charge. Your experts shape the requirements, and our team reviews the work before it reaches you.<\/p>"
 },
 {
  "start": 420.0,
  "end": 480.0,
  "cue": "",
  "html": "<p>For you, that comes down to four things.<\/p><p>Speed without shortcuts, because it’s one team on one problem for five days. The right thing, built, because the requirements are agreed before development starts. Proof that goes beyond a demo, because testing and a security review come before handover. And something you can own, because the code, the design and the documentation are handed over as one asset.<\/p><p>If you look back at the four places ideas get stuck, these are the four answers.<\/p><p>Now, all of that is easy to say on a slide. So let me show you.<\/p>"
 },
 {
  "start": 480.0,
  "end": 480.0,
  "cue": "",
  "html": "<p>This is the longest part of the session: one challenge, taken all the way to a working solution.<\/p>"
 },
 {
  "start": 480.0,
  "end": 570.0,
  "cue": "",
  "html": "<p>Here is the challenge we set ourselves. The company is fictional and the data is synthetic, but anyone who runs a service operation will recognise it.<\/p><p>A store manager emails the service desk. The display cooler by the dairy aisle has stopped holding temperature, and they need help before the evening restock.<\/p><p>Today, somebody reads that email and types it into a system. Then they look up the customer, the equipment, the contract, the service history, and who is available. It takes hours, the choice of technician depends on who happens to be on shift, and afterwards nobody can tell you why that decision was made.<\/p><p>So the intent was this: take that email to an explained dispatch, approved by a person, with every decision recorded.<\/p><p>Let me show you what came out of it.<\/p>"
 },
 {
  "start": 570.0,
  "end": 630.0,
  "cue": "<b>Samples:<\/b> the Open buttons show a simplified example of each one. Save them for the next slides, or for questions.",
  "html": "<p>This is what you would have at the end of a sprint.<\/p><p>Requirements and UI mockups. The architecture and design. A working model. And a test report, a security review and handover documentation, so you know what was tested and what is left to do.<\/p><p>I’ll show you what each one looks like, using the service desk challenge you’ve just seen. I’ve simplified the samples so they’re easy to follow.<\/p>"
 },
 {
  "start": 630.0,
  "end": 750.0,
  "cue": "<b>Optional:<\/b> open one sample. <b>UI mockups<\/b> shows the most in the least time.",
  "html": "<p>Let’s start with the requirements and UI mockups.<\/p><p>We capture the business requirements: the problem, the objectives and the scope. Then our team mocks up the main screens, so everyone building it is working towards the same thing.<\/p><p>This is an early screen from the service project, running on sample data. On the left is the store manager’s email. In the middle, what the AI would pick out of it. On the right, the recommended technician, with the reasons. And along the bottom, the buttons that keep a person in charge.<\/p><p>Our team reviews these screens against the requirements before development starts. The earlier we find a problem, the cheaper it is to change.<\/p>"
 },
 {
  "start": 750.0,
  "end": 840.0,
  "cue": "",
  "html": "<p>Here is a simplified sample of how requirements become a functional specification.<\/p><p>On the left, the questions we ask to clarify the requirements. “Who decides which technician goes?” “What if the dispatcher disagrees?” They’re ordinary questions, and they’re the ones that cause trouble later if nobody asks them.<\/p><p>On the right, the functional requirements. Changing the technician requires a reason. The audit log records who made each decision, and when.<\/p><p>You don’t need to be technical to read that, or to disagree with it. And everybody now means the same thing when they say “done”.<\/p>"
 },
 {
  "start": 840.0,
  "end": 960.0,
  "cue": "<b>Optional:<\/b> open the first sample, then press Next for the design decisions.",
  "html": "<p>Next, the architecture and design. Again, this is a simplified sample.<\/p><p>On the left, the solution architecture. Look at the table at the bottom, because it answers a question buyers should always ask: what changes between the demo and production? Here, the local instances are replaced by managed services.<\/p><p>On the right, the key design decisions, with the rationale for each one. High-priority jobs need human approval, so accountability is clear. There are as few components as possible, so it is simpler to operate and maintain.<\/p><p>A year from now, when somebody asks “why did they do it this way?”, the answer is written down.<\/p><p>This is how you avoid the demo that has to be thrown away.<\/p>"
 },
 {
  "start": 960.0,
  "end": 1290.0,
  "cue": "<b>Demo, about 5 minutes.<\/b> Use the buttons on the slide, or the Demos card below.<ol><li><b>Dispatch a ticket.<\/b> “The system suggests, and it gives its reasons.” Pause before the approval. “The system has done the chasing. A person makes the call.”<\/li><li><b>Technician’s phone.<\/b> Open the Store #128 job. “The technician sees the job, and nothing else.”<\/li><li><b>Healthcare version.<\/b> “The same framework, in a different industry.”<\/li><\/ol>",
  "html": "<p>Then comes development, and a working model.<\/p><p>You’ll recognise the screen from a moment ago. The difference is that this one does the job, so your people can use it and tell us what to change.<\/p><p>Let me show you.<\/p>"
 },
 {
  "start": 1290.0,
  "end": 1410.0,
  "cue": "<b>Demo, about 60 seconds.<\/b> Select <b>Open the audit trail<\/b> on the slide. Show the approval next to what the AI recommended. The table has a simplified sample of each item if someone asks.",
  "html": "<p>The last part is testing and handover. Most demos never get this far.<\/p><p>We review the build against the requirements. We run automated tests and a security review. And then we write the handover documentation, so another team could maintain it.<\/p><p>These reviews do find things. In this project, the verdict on an early version was, in effect, good demo, not ready for production. That is exactly what a review is for. We fixed the priority gaps, and what remains is written down for everyone to see.<\/p><p>Today, ninety-seven automated backend tests pass on the demo build. And the system keeps its own record too. Let me show you that.<\/p>"
 },
 {
  "start": 1410.0,
  "end": 1470.0,
  "cue": "",
  "html": "<p>What I’d like you to take from this is simple. A requirement became a working feature, and the feature leaves an audit trail.<\/p><p>The requirement was for a person to approve the dispatch. There’s a button for it on the screen, and the approval is recorded afterwards.<\/p><p>Is it in production? No, and I wouldn’t tell you that it was. It is a working model that has answered the big question: is this worth taking further? What happens after a yes is the next part.<\/p>"
 },
 {
  "start": 1470.0,
  "end": 1470.0,
  "cue": "",
  "html": "<p>So let’s talk about going from a proven idea to something you can run your business on.<\/p>"
 },
 {
  "start": 1470.0,
  "end": 1560.0,
  "cue": "",
  "html": "<p>Here is how I’d separate the two.<\/p><p>On the left, what a sprint can prove. The idea solves the real problem. People can use it, and they’ll tell you what’s wrong with it. The AI’s recommendations can be explained. And the design stretches beyond the first case.<\/p><p>On the right, what still has to happen before you run a business on it. Your own sign-on and your real systems. The remaining functions finished. Performance measured under load. And a fresh security test on the final build.<\/p><p>That right-hand list comes from our own handover notes for the system you just saw. When this list is written down, scaling becomes a plan. When it isn’t, that’s where the fifty per cent get stuck.<\/p><p>So who decides whether to take that on, and when?<\/p>"
 },
 {
  "start": 1560.0,
  "end": 1620.0,
  "cue": "<b>Keep this to a minute.<\/b>",
  "html": "<p>At the end of the sprint you make a decision, with evidence in front of you.<\/p><p>You can scale it. You can refine it, with another sprint on the open questions. Or you can stop, having spent five days rather than months. All three are good outcomes.<\/p><p>If the answer is “scale it”, the next step has a name: Iris. Foundry takes an idea from zero to one. Iris takes it from one to a hundred, with governance, guardrails and automation around the work on that right-hand list. Our senior engineers stay with it throughout.<\/p><p>That’s a conversation for after a sprint, so I’ll leave it there. Let’s come back to what Foundry itself can build.<\/p>"
 },
 {
  "start": 1620.0,
  "end": 1620.0,
  "cue": "",
  "html": "<p>Here are the use cases, and why they go beyond vibe coding.<\/p>"
 },
 {
  "start": 1620.0,
  "end": 1710.0,
  "cue": "",
  "html": "<p>At this point some of you are thinking: can’t I do this myself with an AI coding tool over a weekend?<\/p><p>You can certainly get something on a screen. Vibe coding, where you describe what you want and accept what comes back, is a wonderful way to explore an idea. I’d encourage it.<\/p><p>The difference appears when somebody else has to rely on the result. What was it supposed to do? If the answer lives in a chat history, you can’t test against it. Who checked it? Who can maintain it?<\/p><p>Foundry uses AI just as heavily. The difference is that we agree the requirements first, and test and review the build before handover.<\/p><p>Here are two more solutions built that way.<\/p>"
 },
 {
  "start": 1710.0,
  "end": 1800.0,
  "cue": "",
  "html": "<p>The first is ShelfPilot. It plans a store, stocks the shelves, and then helps shoppers find things.<\/p><p>The usual way, somebody redraws the floor plan by hand and the shelves are planned in spreadsheets. You discover the problem while the store is being built.<\/p><p>With ShelfPilot, you upload the drawing you already have. Look at the left. It reads the shelves, the aisles, the rooms and the entrance, and you check it. Then you see every shelf and product in 3D, at real size, and walk the aisles as a shopper would, before a single shelf is moved.<\/p><p>And the same plan keeps working after opening day. On the right is the store kiosk. A shopper searches for a product, and it shows the way to the aisle and the exact shelf.<\/p>"
 },
 {
  "start": 1800.0,
  "end": 1860.0,
  "cue": "",
  "html": "<p>The part in between is the one I find most interesting: ShelfPilot stocks the shelves itself.<\/p><p>You tell it what you sell, and how much space each category should get. It puts each product on the right kind of shelf, so frozen goods only go into freezers. It works out how many packs fit, and it checks the weight.<\/p><p>Look at the top row of the shelf screen. Eight wide, five deep, forty units. Nobody worked that out in a spreadsheet. Change the range, and the shelves are filled again in seconds.<\/p><p>People still agree the plan. It is drafted, reviewed and approved in one place. And the same tool works for shops, warehouses and wholesale.<\/p><p>ShelfPilot is at the MVP stage today and is being refined with customer feedback.<\/p>"
 },
 {
  "start": 1860.0,
  "end": 1980.0,
  "cue": "",
  "html": "<p>The second is for anyone who buys stock to sell it: distributors, retailers, manufacturers.<\/p><p>You already have the data. It’s in exports from your sales, inventory and purchasing systems. And somewhere, somebody rebuilds the same pivot tables every week.<\/p><p>Sales Analytics takes those exports, or connects to your ERP, and answers three questions. What will sell, with a likely range, because an honest forecast shows its uncertainty. What will run short, by comparing the days of stock you have with how long the supplier takes. And what to buy, by when, from whom.<\/p><p>Look at the top row in the middle panel. Twelve days of cover, and a forty-five day lead time. In a spreadsheet, you find that out when an order can’t be filled. Here, you find out while you can still do something about it.<\/p><p>The figures are sample data. The question is one I suspect you have this week.<\/p><p>So: field service, store planning, purchasing. Three very different problems, with one way of working behind them. The natural question is, what would yours be?<\/p>"
 },
 {
  "start": 1980.0,
  "end": 1980.0,
  "cue": "",
  "html": "<p>That’s where the complimentary sprints come in.<\/p>"
 },
 {
  "start": 1980.0,
  "end": 2100.0,
  "cue": "",
  "html": "<p>Which brings me to the offer. We are giving away two complimentary Foundry Sprints to organisations on this webinar.<\/p><p>If you’re selected, you bring one business challenge. You leave with a working model for it, the documentation behind it, and a clear list of what production would need.<\/p><p>Because there are only two, we have to choose carefully, and here is what we’re looking for.<\/p><p>A real business challenge, with an outcome you can measure. A sponsor who can decide what happens next, because the saddest result would be a great sprint with nobody to say yes. Someone who knows the process and can give us time every day. Data we can use, and it can be sample or anonymised. And a scope of one workflow. Your whole ERP won’t fit in a week.<\/p><p>You don’t need a specification, and you don’t need to know what the solution looks like. If you can finish the sentence “it would change things for us if we could…”, you have enough to apply.<\/p><p>[Say how to apply, the closing date, and when you will reply.]<\/p>"
 },
 {
  "start": 2100.0,
  "end": 2580.0,
  "cue": "",
  "html": "<p>Let’s go to your questions. And if you don’t have a question, tell me the idea that got stuck. I’d love to hear which of the four places it was.<\/p><p>[Close, with one minute left:] Thank you for your time today. If you take one thing away, let it be this: start with the outcome, get something real in front of people within days, and write down what production needs before you celebrate. The application details are in the chat. I look forward to reading yours.<\/p>"
 }
];
