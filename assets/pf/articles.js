/* Multigate News and Insights: article copy and the shared article renderer (desktop and phone use the same markup).
   Copy is drafted from each headline. Swap it for the final editorial text; the layout needs no change.
   Body blocks: ['p', text] paragraph, ['h', text] sub-heading, ['q', text] pull quote, ['ul', [items]] list. **bold** is supported. */
(function () {
  'use strict';
  var TEAM = { n: 'Multigate Team', r: 'Editorial' };
  var EJIKE = { n: 'Ejike Ngene', r: 'Chief Operating Officer', img: 'assets/pf/blog/avatar.png' };

  var A = [
    { slug: 'why-african-treasury-needs-a-system-that-thinks', cat: 'Insights', date: 'Oct 28, 2026', read: 6, au: EJIKE, card: 'hero',
      title: 'Why African treasury needs a system that thinks', graphic: 'Intelligent Treasury Management Systems.',
      dek: 'Treasury teams across the continent run on spreadsheets, bank portals and goodwill. A system that can reason across all of it changes what the team is able to do.',
      body: [
        ['p', 'Ask a treasurer at a company operating in four African markets how they know their cash position, and the honest answer is usually a mix of bank portals, exported statements and a spreadsheet that one person understands. It works, in the way a patched road works. It gets you there, slowly, until the day it does not.'],
        ['p', 'The problem is not effort. It is structure. Liquidity sits in many banks and many currencies, each with its own cut-off times, reporting formats and rules. Every decision, from where to hold cash to when to convert it, depends on information that is already out of date by the time it is assembled.'],
        ['h', 'Visibility is not the same as control'],
        ['p', 'Most treasury software promises a single view of cash. That is a necessary first step and a surprisingly hard one on this continent, where account data arrives in different shapes and at different speeds. But a consolidated screen only tells you where you stand. It does not tell you what to do about it.'],
        ['p', 'A system that thinks starts from the decision rather than the report. It knows that a payment due in Lagos on Friday needs naira, that the naira sits in the wrong entity, and that moving it today costs less than moving it tomorrow. It surfaces the choice, shows its reasoning, and lets the treasurer approve it.'],
        ['q', 'The goal is not to replace the treasurer. It is to give them the hours back that go into assembling the picture, so they can spend them on judgement.'],
        ['h', 'What a thinking system actually does'],
        ['ul', [
          '**Reads every account in one language.** Balances, forecasts and obligations from every bank and market are normalised into a single model of the business.',
          '**Forecasts continuously.** Cash flow projections update as invoices, payroll runs and trade settlements change, not at month end.',
          '**Recommends and explains.** Each suggested action, whether a conversion, a transfer or a hedge, comes with the numbers behind it.',
          '**Acts inside guardrails.** Approvals, limits and audit trails sit in the system itself, so speed never comes at the cost of control.']],
        ['h', 'Built for the continent, not adapted to it'],
        ['p', 'Global platforms were designed around deep, liquid markets and predictable settlement. African treasury lives with currency controls, thin corridors, local licensing and counterparties that matter more than any rate sheet. A system that thinks well here has to understand those constraints natively, because they shape almost every decision.'],
        ['p', 'That is the idea behind how we are building Multigate: a single place where payments, liquidity and trade finance are connected, and where intelligence is a property of the system rather than a feature added to a dashboard.'],
        ['h', 'Where this goes next'],
        ['p', 'As more settlement moves to real time, the gap between teams that can see and act instantly and teams that cannot will widen. Treasury stops being a back-office function that reports on the past and becomes a front-line capability that shapes growth. The companies that get there first will do it by trusting a system with the routine, and keeping their people for the judgement calls.'],
      ] },

    { slug: 'reflections-on-building-africas-treasury-and-trade-network', cat: 'Insights', date: 'Oct 14, 2026', read: 5, au: TEAM, card: 'c1',
      title: 'Reflections on Building Africa’s Treasury and Trade Network', graphic: 'Building the network, one corridor at a time.',
      dek: 'Building treasury and trade infrastructure in Africa has shown us the complexity, the responsibility, and the immense opportunity firsthand.',
      body: [
        ['p', 'When we started, the question people asked most was whether Africa needed another payments company. The more useful question turned out to be a different one: why does moving money between two African businesses still feel harder than moving it between two businesses anywhere else?'],
        ['p', 'Answering that has taught us more than any plan we wrote on day one. Here is some of what we have learned.'],
        ['h', 'Complexity is the product'],
        ['p', 'Fifty-four countries means a patchwork of currencies, regulators, banking hours and reporting rules. It is tempting to treat this as friction to be hidden. We have come to see it as the thing customers actually need help with. A finance team does not want to know that a corridor is difficult. They want it to work, and they want to trust that someone has handled the difficulty properly.'],
        ['h', 'Responsibility comes first'],
        ['p', 'Money is not like other software. A bug in a photo app is an annoyance. A bug in a settlement is someone’s payroll, someone’s supplier, someone’s stock arriving or not arriving. That changes how you build: slower where it matters, with controls, reconciliation and licensing treated as foundations rather than paperwork.'],
        ['q', 'Trust in financial infrastructure is earned in the boring moments, when everything works and nobody has to think about it.'],
        ['h', 'Partners make the network'],
        ['p', 'No single company will connect a continent. The network we are building depends on banks, regulators, fintechs and corporates choosing to work together on shared rails. Every integration teaches us something about how a market really operates, and every partner makes the next connection easier.'],
        ['h', 'The opportunity is real'],
        ['p', 'Intra-African trade is still a small share of what the continent’s businesses buy and sell, and a large part of the reason is how hard it is to pay, get paid and manage cash across borders. Reduce that friction and growth follows. We see it in customers who expand into a second and third market within months rather than years, because the money side stopped being the obstacle.'],
        ['p', 'We are early. The work ahead is larger than the work behind us. But the direction is clear, and we are grateful to the customers, partners and colleagues who are building it with us.'],
      ] },

    { slug: 'treasury-used-to-run-on-the-business-day', cat: 'Insights', date: 'Sep 30, 2026', read: 5, au: TEAM, card: 'c2',
      title: 'Treasury Used to Run on the Business Day. What Replaced it?', graphic: 'From the business day to always-on.',
      dek: 'Settlement that took days now takes minutes. Here’s what always-on treasury means for liquidity, AI, controls and who you partner with.',
      body: [
        ['p', 'For decades, treasury ran on the banking calendar. Payments were batched, cut-offs were fixed, and cash sat in transit for a day or two while everyone agreed not to look at it too closely. The whole discipline of forecasting, buffering and funding was built around that rhythm.'],
        ['p', 'That rhythm is breaking. Instant payment rails, 24-hour settlement and stablecoin corridors mean money can now move at any hour, in minutes. The calendar no longer sets the pace. The business does.'],
        ['h', 'Liquidity: from buffers to precision'],
        ['p', 'When settlement takes days, you hold buffers against the uncertainty. When it takes minutes, you can hold less and place it better. The gain is real, but so is the new pressure: you can no longer rely on a slow cycle to hide a shortfall. Funding has to be right at the moment of payment.'],
        ['h', 'AI: from reporting to deciding'],
        ['p', 'A treasury that never closes cannot be run from a morning report. Forecasts need to update continuously, and routine decisions need to be made, or at least proposed, by software that watches the position around the clock. The treasurer’s role moves from assembling information to setting policy and reviewing exceptions.'],
        ['h', 'Controls: from checkpoints to guardrails'],
        ['p', 'The old controls assumed time. A second pair of eyes before the end-of-day batch. A call to the bank. In an always-on world those checkpoints disappear, so the controls have to move inside the system: limits, approvals, anomaly detection and audit trails that work at the speed of the payment itself.'],
        ['q', 'Speed does not reduce the need for control. It moves control from a person at a checkpoint to a rule inside the flow.'],
        ['h', 'Partners: choose for the hours you keep'],
        ['p', 'If your treasury never closes, your partners cannot either. Banks, payment providers and liquidity sources now need to be judged by availability, transparency and how they behave outside business hours as much as by price. A cheap corridor that fails at midnight is not cheap.'],
        ['h', 'What to do now'],
        ['ul', [
          'Map which of your payments could settle in real time today, and which are held back only by habit.',
          'Review your policies for anything that assumes a business-day delay.',
          'Ask each provider what happens when something goes wrong at 2am on a Sunday.',
          'Start with a small, well-controlled flow and expand as confidence grows.']],
      ] },

    { slug: 'how-cfos-can-lead-in-economically-turbulent-times', cat: 'Insights', date: 'Sep 16, 2026', read: 5, au: TEAM, card: 'c3',
      title: 'How CFOs Can Lead in Economically Turbulent Times', graphic: 'Leading finance through volatility.',
      dek: 'Trade and supply chain disruptions, currency volatility, and regulatory changes require adaptability and vigilant financial oversight.',
      body: [
        ['p', 'Turbulence is not new for African finance leaders. Currency moves, shifting import rules and supply chains that can change overnight are part of the operating environment. What has changed is the speed and the number of things moving at once, which puts more weight on the CFO as the person who has to hold the business steady.'],
        ['h', '1. Know your cash, every day'],
        ['p', 'In calm times a weekly view of liquidity may be enough. In volatile times it is not. Leaders who steer well share a habit: they know where cash is, in which currency, and what is committed against it, every morning. That discipline turns a surprise into a decision.'],
        ['h', '2. Treat currency as a managed exposure'],
        ['p', 'Currency risk becomes damaging when it is accidental. Map where revenue and costs are denominated, decide deliberately what you are willing to carry, and use natural offsets and hedges for the rest. The goal is not to remove volatility but to make sure it does not decide your margin for you.'],
        ['h', '3. Stress the supply chain, not just the budget'],
        ['p', 'Disruption usually arrives through a supplier, a port or a payment that cannot be made. Run scenarios that ask what happens if your biggest supplier is delayed for six weeks, or if a key corridor closes. The answers show where to hold inventory, diversify partners or secure trade finance in advance.'],
        ['q', 'Resilience is cheaper to build before you need it, and it is easier to get approved when the board is not already worried.'],
        ['h', '4. Stay ahead of regulation'],
        ['p', 'Rules on foreign exchange, reporting and cross-border payments change often and differ by market. Build a clear owner and a routine for tracking them, and favour partners who are licensed and transparent about how they comply, so that a rule change is a configuration problem rather than a crisis.'],
        ['h', '5. Communicate early and plainly'],
        ['p', 'Boards, lenders and teams cope better with bad news than with uncertainty. Share the picture, the assumptions and the plan, and update them when facts change. Credibility built in a difficult quarter lasts a long time.'],
        ['p', 'None of this requires predicting the next shock. It requires visibility, options and a team that knows what it will do. That is what vigilant oversight looks like in practice.'],
      ] },

    { slug: 'multigate-obtains-regulatory-approval-for-remittances-to-kenya', cat: 'Company', date: 'Sep 2, 2026', read: 4, au: TEAM, card: 'c4',
      title: 'Multigate Obtains Regulatory Approval for Remittances to Kenya', graphic: 'Cleared for remittances to Kenya.',
      dek: 'A new licence lets Multigate move money to Kenya directly, for businesses and the people they pay.',
      body: [
        ['p', 'Multigate has received regulatory approval to process remittances to Kenya. The approval allows us to move money into the country through a licensed route, with the compliance, reporting and consumer protections that come with it.'],
        ['h', 'Why Kenya'],
        ['p', 'Kenya is one of the most active payments markets on the continent, with a deeply embedded mobile money ecosystem and a large, globally connected diaspora and business community. For companies paying suppliers, staff and partners there, and for the people who depend on those payments, a reliable and compliant route matters.'],
        ['h', 'What changes for customers'],
        ['ul', [
          '**A licensed path.** Payments to Kenya now run through a route that meets local regulatory requirements end to end.',
          '**Predictable settlement.** Clear timelines and status updates, so finance teams know when funds arrive.',
          '**One platform.** Kenyan payouts sit alongside the rest of your treasury and trade activity, with the same controls and reporting.']],
        ['h', 'Built on compliance'],
        ['p', 'Moving money is a responsibility before it is a product. The approval reflects the work our teams have done on governance, risk management and operational readiness, and we will continue to work closely with regulators and banking partners as the corridor grows.'],
        ['q', 'Regulatory approval is not a finish line. It is the start of being accountable, every day, for every payment.'],
        ['h', 'What comes next'],
        ['p', 'Kenya is part of a broader effort to connect African markets through compliant, transparent rails. We will continue to add corridors, deepen local partnerships and share progress as it happens. Customers who would like to learn more about sending to Kenya can speak with our team.'],
      ] },

    { slug: 'african-firms-can-shape-the-global-financial-sector', cat: 'Insights', date: 'Aug 19, 2026', read: 5, au: TEAM, card: 'c5',
      title: 'African firms can shape the global financial sector', graphic: 'Africa’s turn to set the standard.',
      dek: 'Settlement that took days now takes minutes. Africa’s fastest-moving firms are building for that world, and the rest of the sector is watching.',
      body: [
        ['p', 'The usual story casts African finance as a market to be reached: a place where global institutions arrive with products built elsewhere. That story is becoming outdated. Increasingly, the most interesting work in financial infrastructure is being done by firms that started with constraints the rest of the world has not had to solve.'],
        ['h', 'Constraints produce good design'],
        ['p', 'Mobile money reached scale in Africa because bank branches did not. Cross-border businesses learned to handle many currencies and thin corridors because they had no choice. Those pressures push teams toward simple interfaces, low costs and systems that work when conditions are imperfect, which are exactly the qualities the wider market now wants.'],
        ['h', 'Three advantages'],
        ['ul', [
          '**No legacy to protect.** Many firms are building on real-time rails from the start rather than retrofitting batch systems.',
          '**Multi-currency by default.** Managing many currencies and regulators is the baseline, not an edge case.',
          '**Mobile-first customers.** Product design has been shaped by how people and businesses actually pay.']],
        ['h', 'What it will take'],
        ['p', 'Potential is not the same as influence. To shape the global sector, African firms need access to capital on fair terms, clear and harmonised regulation across borders, and the confidence to set standards rather than follow them. They also need partners who treat the continent as a source of ideas, not only a destination for them.'],
        ['q', 'The next generation of financial infrastructure will be judged on whether it works under pressure. That is where African firms have been training for years.'],
        ['h', 'An invitation'],
        ['p', 'We build in this market and believe the ideas coming out of it will matter well beyond it. If you are working on the same problems, whether as a bank, a fintech, a regulator or a corporate, we would like to hear from you.'],
      ] },

    { slug: 'multigate-qualifies-as-licensed-swift-business-application-provider', cat: 'Technical', date: 'Aug 5, 2026', read: 4, au: TEAM, card: 'c6',
      title: 'Multigate Qualifies as Licensed Swift Business Application Provider', graphic: 'Licensed to connect to Swift.',
      dek: 'Qualifying as a licensed Swift business application provider means closer integration with the network banks already trust.',
      body: [
        ['p', 'Multigate has qualified as a licensed Swift business application provider. The designation recognises that our software meets Swift’s standards for connecting to its network, and it gives banks and corporates additional confidence when they build on our platform.'],
        ['h', 'What the designation means'],
        ['p', 'Swift is the messaging network used by financial institutions around the world to send secure payment instructions. A business application provider is a software company whose products integrate with that network and have been reviewed against Swift’s requirements. It is a signal that the product works with Swift properly and is maintained to a recognised standard.'],
        ['h', 'Why it matters for our customers'],
        ['ul', [
          '**Faster integration.** Banks and corporates that already use Swift can connect to Multigate with familiar standards and less bespoke work.',
          '**Greater assurance.** The designation reflects independent review of how our software handles secure messaging.',
          '**Fewer surprises.** Standards-based connectivity means more predictable behaviour across institutions and corridors.']],
        ['h', 'Part of a wider approach'],
        ['p', 'We have chosen to build with licensed, standards-based foundations wherever possible. For a platform that handles payments and liquidity for businesses across Africa, that is not a marketing position, it is a requirement. Each licence, certification and approval is another way to show customers and partners that the platform can be relied on.'],
        ['q', 'Banks do not adopt software on enthusiasm. They adopt it on evidence, and standards are how that evidence is shared.'],
        ['h', 'What comes next'],
        ['p', 'We will continue to align our product with the standards our banking partners use, and to expand the ways customers can connect. If your institution would like to discuss integrating with Multigate over Swift, our team would be glad to help.'],
      ] },

    { slug: 'named-virtual-accounts-give-every-customer-their-own-account', cat: 'Product', date: 'Jul 22, 2026', read: 4, au: TEAM, card: 'c7',
      title: 'Named Virtual Accounts: Give Every Customer Their Own Account', graphic: 'Every customer, their own account.',
      dek: 'Named virtual accounts give each of your customers account details of their own, under your brand, with a separate balance and transaction history.',
      body: [
        ['p', 'Most businesses that collect money across African markets end up with the same problem: dozens of customers paying into one account, and a finance team left to work out who paid what. Named virtual accounts are built to remove that problem at the source.'],
        ['h', 'What they are'],
        ['p', 'A named virtual account is a set of account details issued to one customer, one platform user or one entity. Payments sent to those details are credited to that account alone, with its own balance and its own transaction history, while the funds stay connected to your underlying banking.'],
        ['p', 'Because each account carries your customer’s name, the people paying into it see something they recognise and trust.'],
        ['h', 'Why it matters'],
        ['ul', [
          '**Reconciliation without the detective work.** Every incoming payment arrives already matched to the customer it belongs to.',
          '**A better experience for your customers.** They get dedicated account details under your brand, not a shared reference number.',
          '**Clear records.** Each account keeps its own history, which makes statements, audits and disputes far simpler.',
          '**Control stays with you.** Accounts are issued and managed from the same platform you use to see and move your cash.']],
        ['h', 'Who it is for'],
        ['p', 'Named virtual accounts suit any business that collects from many payers: platforms and marketplaces that hold funds for their users, distributors who bill hundreds of retailers, and payment companies that need to offer local account details in several countries without opening a bank account in each one.'],
        ['q', 'The best reconciliation process is the one you never have to run, because every payment already knows where it belongs.'],
        ['h', 'How it fits with the rest of Multigate'],
        ['p', 'Named virtual accounts work alongside cash visibility and payments and FX. Money collected into customer accounts appears in your live cash position, can be converted between currencies, and can be paid onwards to beneficiaries across our markets, all from one screen.'],
        ['p', 'If you would like to see how named accounts could work for your business, our team can walk you through the set-up for your markets.'],
      ] },

    { slug: 'payables-financing-get-suppliers-paid-early-and-keep-your-terms', cat: 'Product', date: 'Jul 8, 2026', read: 5, au: TEAM, card: 'c8',
      title: 'Payables Financing: Get Suppliers Paid Early and Keep Your Terms', graphic: 'Suppliers paid early. Your terms unchanged.',
      dek: 'Payables Financing gives eligible suppliers early payment on invoices you have already approved, while your own payment terms stay exactly as they are.',
      body: [
        ['p', 'Long payment cycles are a quiet tax on African supply chains. A supplier delivers goods, the invoice is approved, and then they wait weeks or months for money they have already earned. Many borrow at high rates in the meantime just to keep operating.'],
        ['p', 'Payables Financing is designed to break that trade-off. Buyers keep the payment terms they have negotiated. Suppliers get paid early.'],
        ['h', 'How it works'],
        ['ul', [
          '**You approve an invoice**, as you normally would.',
          '**The supplier is offered early payment** on that approved invoice, funded by participating banks and lenders.',
          '**The supplier chooses.** They take the early payment when they need the cash, or wait for the original due date.',
          '**You pay on the original terms.** Your payment date does not change.']],
        ['h', 'Why it works for buyers'],
        ['p', 'Buyers strengthen their supply chain without spending their own balance sheet. Suppliers stay healthier, deliveries are steadier, and relationships improve, all without renegotiating terms or paying earlier than planned.'],
        ['h', 'Why it works for suppliers'],
        ['p', 'Because the invoice has already been approved by a creditworthy buyer, the cost of early payment reflects that buyer’s standing rather than the supplier’s own. For many small and mid-sized suppliers, that is a better price than they could reach on their own.'],
        ['q', 'The invoice is already approved. The only thing left to decide is how long the supplier has to wait for it.'],
        ['h', 'Funded by a network, not a single lender'],
        ['p', 'Early payment is provided by participating banks and lenders on the Multigate network. That spreads the funding, keeps pricing competitive and means the programme can grow as more financiers join.'],
        ['p', 'If you are a corporate buyer interested in offering this to your suppliers, or a financier interested in funding approved invoices, speak to our team.'],
      ] },

    { slug: 'why-we-joined-multigate', cat: 'Company', date: 'Jun 24, 2026', read: 5, au: TEAM, card: 'c9',
      title: 'Why We Joined Multigate', graphic: 'Why we joined.',
      dek: 'Four people from across the team on what drew them to Multigate, and what keeps them here.',
      body: [
        ['p', 'Nobody on this team arrived by the same road. Some of us came from banks, some from startups, some from the companies that struggle with these problems every day. Here are four of us, from four different parts of the business, on why we said yes.'],
        ['h', 'Engineering: “I wanted hard problems that matter”'],
        ['p', 'I had worked on payments before, and I knew how much of it is plumbing nobody sees. What drew me here was the chance to build that plumbing for markets where it barely exists. Every integration is different, every country has its own rules, and when it works, a business somewhere gets paid on time. That is a hard problem worth solving.'],
        ['h', 'Treasury operations: “I used to be the customer”'],
        ['p', 'Before Multigate I ran cash for a company with accounts in five countries. I spent my mornings in bank portals and my evenings in spreadsheets. When I saw what this team was building, I recognised every frustration. Joining felt less like changing jobs and more like finally fixing the thing I had complained about for years.'],
        ['h', 'Partnerships: “Trust is built one conversation at a time”'],
        ['p', 'Banks and regulators do not move on slide decks. They move when they believe you will still be there, behaving the same way, in three years. I joined because the company treats that seriously, and because the people here would rather be thorough than fast when it counts.'],
        ['h', 'Compliance: “Doing it properly is the product”'],
        ['p', 'In a lot of places, compliance is the team that says no. Here it is part of how we decide what to build and how. Being trusted to shape that, rather than police it afterwards, is why I stayed past my first year.'],
        ['q', 'We came for different reasons. We stay for the same one: the work is real, and it makes money move for people who needed it to.'],
        ['h', 'Come and join us'],
        ['p', 'If any of this sounds like you, we would like to hear from you. We are always interested in people who care about getting the details right.'],
      ] },

    { slug: 'a-day-in-the-life-of-multigates-treasury-operations-team', cat: 'Company', date: 'Jun 10, 2026', read: 4, au: TEAM, card: 'c10',
      title: 'A Day in the Life of Multigate’s Treasury Operations Team', graphic: 'A day in the life.',
      dek: 'From the first balance check to the last payment run, here is what a normal day looks like for the team that keeps money moving.',
      body: [
        ['p', 'There is no such thing as a typical day in treasury operations, but there is a rhythm. This is what it looks like from the inside.'],
        ['h', 'Early morning: check the picture'],
        ['p', 'The day starts before the first meeting, with the view of cash. Overnight balances across banks and currencies are reviewed, any failed or pending payments are flagged, and the team agrees on what needs attention first. A quiet dashboard is the best start to a day.'],
        ['h', 'Mid-morning: approvals and exceptions'],
        ['p', 'Payments move through approval. Most go through cleanly. The ones that do not, a mismatched reference, a beneficiary detail that does not look right, a limit about to be crossed, get the team’s full attention. Catching them early is the whole job.'],
        ['h', 'Lunchtime: the markets wake up'],
        ['p', 'Different corridors have different rhythms. While one market is winding down, another is in full swing. Someone is always watching settlement, in whatever time zone the money happens to be in.'],
        ['q', 'Good operations work is mostly invisible. If we did our jobs well, nobody noticed.'],
        ['h', 'Afternoon: talking to partners and customers'],
        ['p', 'Calls with banking partners, questions from customers about a payment status, conversations with product about what the team keeps running into. The best feature ideas we have started as a frustration someone mentioned on a Tuesday afternoon.'],
        ['h', 'End of day: reconcile and hand over'],
        ['p', 'Accounts are reconciled, open items are written up, and the handover goes to whoever is covering the next window. Then, for a few minutes, everyone gets to look at a clean screen and go home.'],
        ['p', 'It is detailed, sometimes stressful and occasionally very satisfying work. If you like being the person who makes sure things arrive, you would fit right in.'],
      ] }
  ];

  var IMG = { c1: 'assets/pf/blog/c1.png', c2: 'assets/pf/blog/c2.png', c3: 'assets/pf/blog/c3.png', c4: 'assets/pf/blog/c4.png', c5: 'assets/pf/blog/c5.png', c6: 'assets/pf/blog/c6.png', c7: 'assets/pf/blog/c7.png', c8: 'assets/pf/blog/c8.png', c9: 'assets/pf/blog/c9.png', c10: 'assets/pf/blog/c10.png' };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  var inl = function (s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); };
  var eb = function (t) { return '<span class="ar-eb"><i></i>' + t + '</span>'; };

  function find(slug) { for (var i = 0; i < A.length; i++) if (A[i].slug === slug) return A[i]; return A[0]; }
  function body(a) {
    return a.body.map(function (b) {
      if (b[0] === 'h') return '<h2>' + inl(b[1]) + '</h2>';
      if (b[0] === 'q') return '<blockquote>' + inl(b[1]) + '</blockquote>';
      if (b[0] === 'ul') return '<ul>' + b[1].map(function (x) { return '<li>' + inl(x) + '</li>'; }).join('') + '</ul>';
      return '<p>' + inl(b[1]) + '</p>';
    }).join('');
  }
  /* the three "Don't miss these" cards: the next three articles after this one, wrapping round */
  function related(a) {
    var pool = A.filter(function (r) { return r !== a && r.card !== 'hero'; });
    var i = A.indexOf(a);
    var after = function (r) { return (A.indexOf(r) - i + A.length) % A.length; };
    pool.sort(function (x, y) { return (x.cat === a.cat ? 0 : 1) - (y.cat === a.cat ? 0 : 1) || after(x) - after(y); });
    return pool.slice(0, 3);
  }
  function cards(a, phone) {
    return related(a).map(function (r) {
      var href = 'article.html#' + r.slug;
      return phone
        ? '<a class="bm-card pm-rv" href="' + href + '"><div class="bm-img"><img src="' + IMG[r.card] + '" alt=""></div><span class="bm-eb"><i></i>' + r.cat + '</span><h3>' + esc(r.title) + '</h3><p>' + esc(r.dek) + '</p></a>'
        : '<a class="bl-card pf-news" href="' + href + '"><div class="bl-img"><img class="pf-img" src="' + IMG[r.card] + '" alt="" width="391" height="276"></div><div class="bl-ct">' + eb(r.cat).replace('ar-eb', 'bl-eb') + '<h3><span class="pf-ul">' + esc(r.title) + '</span></h3></div><p>' + esc(r.dek) + '</p></a>';
    }).join('');
  }
  function html(a, phone) {
    var by = '<div class="ar-by">' + (a.au.img ? '<img src="' + a.au.img + '" alt="" width="40" height="40">' : '') + '<div><p class="n">' + a.au.n + '</p><p class="r">' + a.au.r + '</p></div><span class="ar-rt">' + a.date + ' · ' + a.read + ' min read</span></div>';
    return '<div class="ar-hero"><div class="ar-hz"><img class="ar-map" src="assets/pf/about/mapbase.svg" alt=""><p>' + esc(a.graphic) + '</p></div></div>' +
      '<article class="ar-col"><a class="ar-back" href="blog.html"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16 10H4M9 5l-5 5 5 5"/></svg>News and Insights</a>' +
      eb(a.cat) + '<h1>' + esc(a.title) + '</h1><p class="ar-dek">' + esc(a.dek) + '</p>' + by +
      '<div class="ar-body">' + body(a) + '</div>' +
      '<a class="ar-end" href="blog.html">Back to all articles<i></i></a></article>' +
      '<section class="ar-more"><h2>Don’t miss these</h2><div class="' + (phone ? 'bm-cards' : 'ar-cards') + '">' + cards(a, phone) + '</div></section>';
  }

  window.PF_ARTICLES = A;
  window.PF_ARTICLE = {
    current: function () { return find((location.hash || '').replace('#', '')); },
    html: html,
    titleFor: function (a) { document.title = a.title + ' | Multigate'; }
  };
})();
