/**
 * First Principles concept module for Ground Truth.
 * Zero external dependencies; strict CSP safe.
 */

export const FIRST_PRINCIPLES_CONCEPT = {
  id: 'first-principles',
  slug: 'first-principles',
  title: 'First Principles',
  subtitle: 'Think from bedrock, not habit.',
  status: 'active',
  accentToken: 'cobalt',
  estimatedMinutes: 14,
  summary:
    'Strip work and personal problems down to what is undeniably true, then rebuild simpler answers from the ground up.',

  curriculum: [
    {
      id: 'fp-1-analogy',
      order: 1,
      title: 'Analogy vs. First Principles',
      subtitle: 'Why copying "how it is done" caps your ceiling.',
      durationMinutes: 3,
      hook: {
        headline: 'Most decisions copy a template instead of checking reality.',
        leftLabel: 'By Analogy',
        leftExample:
          'Look at what peers do, then tweak it 10%. Fast and familiar, but inherits every hidden flaw.',
        rightLabel: 'First Principles',
        rightExample:
          'Break the problem to what is undeniably true, then build up. Slower upfront, cleaner answers.',
      },
      interaction: {
        type: 'classify-binary',
        prompt: 'Sort each everyday decision by how it was reasoned.',
        labels: {
          a: 'By Analogy',
          b: 'First Principles',
        },
        items: [
          {
            id: 'a1',
            statement:
              'Other agencies charge $150/hr, so I will price myself at $140/hr to stay competitive.',
            domain: 'work',
            answer: 'a',
            explanation:
              'This anchors to peer pricing instead of actual client value and your own unit economics—a classic analogy shortcut.',
          },
          {
            id: 'a2',
            statement:
              'My body needs 7.5 hours of sleep and 150 minutes of weekly movement; I will schedule around those two fixed needs first.',
            domain: 'personal',
            answer: 'b',
            explanation:
              'Starts from verifiable biological needs rather than copying a productivity routine.',
          },
          {
            id: 'a3',
            statement:
              'Every startup has a daily 9am standup, so our 4-person remote team should add one.',
            domain: 'work',
            answer: 'a',
            explanation:
              'Copies a familiar ritual without checking whether real-time status sharing is the actual bottleneck.',
          },
          {
            id: 'a4',
            statement:
              'To cut shipping errors, let us measure the exact step where wrong items enter the box rather than adding another review meeting.',
            domain: 'work',
            answer: 'b',
            explanation:
              'Isolates the physical root cause instead of layering on a conventional management fix.',
          },
        ],
      },
      shiftInsight:
        'Analogy is useful for trivial defaults like picking lunch. First principles pays off when defaults feel bloated, expensive, or stuck.',
      bedrockRule:
        'Use analogy to move fast on trivial choices; use first principles when the default feels broken.',
    },

    {
      id: 'fp-2-assumptions',
      order: 2,
      title: 'Spotting Hidden Assumptions',
      subtitle: 'Separating inherited conventions from real constraints.',
      durationMinutes: 3,
      hook: {
        headline: 'Most "constraints" are just conventions wearing a suit.',
        leftLabel: 'Inherited Convention',
        leftExample:
          'Governed by habit, etiquette, past tooling, or "how we have always done it." Always negotiable.',
        rightLabel: 'Hard Constraint',
        rightExample:
          'Governed by physics, math, biology, budget, or binding law. Must be respected.',
      },
      interaction: {
        type: 'tap-to-peel',
        prompt:
          'Tap each highlighted phrase to label it as an Inherited Convention or a Hard Constraint.',
        sentenceSegments: [
          { kind: 'text', text: 'I cannot protect deep focus time because ' },
          {
            kind: 'peelable',
            id: 'p1',
            phrase: 'my team expects instant Slack replies',
            verdict: 'convention',
            underlyingAssumption: 'Responsiveness means replying within seconds.',
            explanation:
              'An unstated social norm, not a law of reality. Explicit response windows usually work better for everyone.',
          },
          { kind: 'text', text: ', ' },
          {
            kind: 'peelable',
            id: 'p2',
            phrase: 'meetings always default to 60 minutes',
            verdict: 'convention',
            underlyingAssumption: 'Calendar defaults match how long discussion takes.',
            explanation:
              'A software default inherited from old calendars, not a requirement of the work.',
          },
          { kind: 'text', text: ', and ' },
          {
            kind: 'peelable',
            id: 'p3',
            phrase: 'I only have 8 working hours in a day',
            verdict: 'constraint',
            underlyingAssumption: 'Time in a workday is finite.',
            explanation:
              'A real clock boundary. Any realistic schedule has to fit inside finite waking hours.',
          },
          { kind: 'text', text: '.' },
        ],
      },
      shiftInsight:
        'Freedom hides inside mislabeled constraints. The moment you accurately name a convention, it becomes editable.',
      bedrockRule:
        'Ask of every limitation: is this a law of reality, or just a habit nobody questioned?',
    },

    {
      id: 'fp-3-bedrock',
      order: 3,
      title: 'Drilling to Irreducible Truths',
      subtitle: 'Moving past symptoms until you hit bedrock.',
      durationMinutes: 4,
      hook: {
        headline: 'Lazy "why" loops stall in excuses. Bedrock questions uncover mechanisms.',
        leftLabel: 'Lateral / Blame Question',
        leftExample:
          '"Why am I so undisciplined?" Turns a system flaw into vague guilt and dead ends.',
        rightLabel: 'Bedrock Question',
        rightExample:
          '"What specifically fails at 6:30pm?" Uncovers concrete facts you can redesign around.',
      },
      interaction: {
        type: 'depth-ladder',
        surfaceProblem: 'I never have energy to cook healthy dinners on weeknights.',
        rungs: [
          {
            level: 1,
            context: 'Start at the surface complaint. Which question digs deeper?',
            choices: [
              {
                id: 'r1-a',
                question: 'Why am I so undisciplined after work?',
                isBedrock: false,
                feedback:
                  'A common self-blame detour. Character judgments hide the mechanical bottleneck you can actually fix.',
              },
              {
                id: 'r1-b',
                question: 'What specifically happens at 6:30pm that makes cooking fail?',
                isBedrock: true,
                feedback:
                  'Sharp shift to observation. Looking at the exact failure moment reveals real constraints.',
              },
            ],
            revealedTruth:
              'Decision fatigue, 45 minutes of prep, and immediate hunger all collide at 6:30pm.',
          },
          {
            level: 2,
            context: 'Now challenge what the outcome itself actually requires.',
            choices: [
              {
                id: 'r2-a',
                question: 'Which meal-kit subscription is best?',
                isBedrock: false,
                feedback:
                  'This jumps straight to a packaged analogy before defining what a healthy dinner truly needs.',
              },
              {
                id: 'r2-b',
                question: 'What does a healthy dinner actually require at minimum?',
                isBedrock: true,
                feedback:
                  'Strips away culinary theater to isolate the real nutritional requirement.',
              },
            ],
            revealedTruth:
              'Protein, fiber, and micronutrients—ready to eat in under 10 minutes when hungry.',
          },
          {
            level: 3,
            context: 'One last layer down: question the hidden timing assumption.',
            choices: [
              {
                id: 'r3-a',
                question: 'Does preparation have to happen at 6:30pm the same day?',
                isBedrock: true,
                feedback:
                  'That breaks the hidden coupling between cooking time and eating time.',
              },
              {
                id: 'r3-b',
                question: 'Should I wake up at 5am to cook every morning?',
                isBedrock: false,
                feedback:
                  'A narrow jump that trades evening fatigue for sleep debt without checking the core constraint.',
              },
            ],
            revealedTruth:
              'Preparation and eating can be completely decoupled in time.',
          },
        ],
        finalGroundTruths: [
          'Nutrition is chemistry, not chef theater.',
          'Hunger and low willpower at 6:30pm are predictable.',
          'Prep and eating can be decoupled in time.',
        ],
      },
      shiftInsight:
        'You have reached bedrock when a statement cannot be broken down further without becoming trivial—and stays true regardless of tools or trends.',
      bedrockRule:
        'Keep peeling until you hold facts of physics, biology, math, or human behavior—not excuses or preferences.',
    },

    {
      id: 'fp-4-reconstruct',
      order: 4,
      title: 'Reconstructing Solutions',
      subtitle: 'Assembling a simpler answer from bedrock up.',
      durationMinutes: 4,
      hook: {
        headline: 'Deconstruction is only half the work. Reconstruction is the payoff.',
        leftLabel: 'Critique Only',
        leftExample:
          'Pointing out why meetings and trackers feel broken leaves everyone stuck with the old default.',
        rightLabel: 'Reconstruct from Bedrock',
        rightExample:
          'Assemble only the smallest blocks required by your ground truths—nothing inherited.',
      },
      interaction: {
        type: 'truth-composer',
        problemContext: 'A 6-person team feels their recurring async updates are not working.',
        groundTruths: [
          'Teammates only need visibility into blockers and key decisions.',
          'Live conversation is high-bandwidth for ambiguity, wasteful for status.',
          'Reading takes 3x less collective time than listening.',
        ],
        conventionalDefault: {
          title: 'Conventional Default',
          description:
            'Daily 45-minute round-robin meetings plus a color-coded 14-column status tracker nobody opens.',
        },
        buildingBlocks: [
          {
            id: 'b1',
            label: '2-minute written Friday summary',
            isEssential: true,
            feedback:
              'Honors the reading-speed truth and creates crisp shared visibility without consuming calendar blocks.',
          },
          {
            id: 'b2',
            label: 'Optional 15-min live blocker huddle',
            isEssential: true,
            feedback:
              'Reserves synchronous bandwidth strictly for real ambiguity and fast trade-offs.',
          },
          {
            id: 'b3',
            label: 'Daily 45-min round-robin',
            isEssential: false,
            feedback:
              'Inherited habit—spends collective live time on one-way status that is 3x faster to read.',
          },
          {
            id: 'b4',
            label: 'Color-coded 14-column spreadsheet',
            isEssential: false,
            feedback:
              'Adds maintenance friction without increasing clarity on blockers or decisions.',
          },
          {
            id: 'b5',
            label: 'Clear owner per decision',
            isEssential: true,
            feedback:
              'Directly satisfies the decision-visibility truth so work never stalls in ambiguity.',
          },
        ],
        reconstructedSummary:
          'A 2-minute written summary, clear decision owners, and an optional 15-minute blocker huddle satisfy all three truths in a fraction of the time.',
      },
      shiftInsight:
        'First-principles solutions almost always look simpler than conventional ones because they drop inherited baggage.',
      bedrockRule:
        'Build back only what the ground truths demand, then test the smallest version this week.',
    },
  ],

  scenarios: [
    /* ── Working Life (3) ─────────────────────────────────────────────── */
    {
      id: 'w-meetings',
      conceptId: 'first-principles',
      domain: 'work',
      category: 'Focus & Team Cadence',
      title: 'The Meeting-Packed Calendar',
      hook: '16 hours of weekly syncs, yet dependencies still slip before demos.',
      durationMinutes: 4,
      situation:
        'Your 6-person product team spends 16 hours a week in recurring syncs, yet people still miss dependencies and scramble before Friday demos. Leadership suggests adding a Tuesday mid-sprint check-in.',
      statements: [
        {
          id: 'wm-1',
          text: 'Everyone on the team needs to attend every sync to stay aligned.',
          verdict: 'convention',
          explanation:
            'Alignment requires shared visibility into decisions and blockers, not simultaneous room attendance.',
        },
        {
          id: 'wm-2',
          text: 'Complex trade-offs sometimes need live back-and-forth to resolve quickly.',
          verdict: 'constraint',
          explanation:
            'High-ambiguity decisions genuinely benefit from rapid synchronous bandwidth.',
        },
        {
          id: 'wm-3',
          text: 'Status updates must be spoken aloud in a meeting.',
          verdict: 'convention',
          explanation:
            'Reading a crisp 200-word written update takes 1 minute instead of 30 minutes of group listening.',
        },
        {
          id: 'wm-4',
          text: 'Each maker only has ~25–30 peak cognitive hours per week for deep work.',
          verdict: 'constraint',
          explanation:
            'A biological attention limit—fragmenting focus blocks destroys real output.',
        },
      ],
      reconstructionChoices: [
        {
          id: 'wm-c1',
          label: 'Shorten every recurring meeting from 60 to 45 minutes and add the Tuesday check-in.',
          archetype: 'analogy',
          feedback:
            'Trims around the edges of the existing habit while adding another calendar fracture to deep work.',
        },
        {
          id: 'wm-c2',
          label: 'Cancel all meetings permanently and move 100% of collaboration to chat.',
          archetype: 'naive',
          feedback:
            'Ignores the hard constraint that high-ambiguity trade-offs stall in slow text threads.',
        },
        {
          id: 'wm-c3',
          label:
            'Replace status syncs with a crisp written Mon/Thu check-in, protect 3-hour daily focus blocks, and keep one optional 25-minute live slot strictly for unresolved blockers.',
          archetype: 'first-principles',
          feedback:
            'Honors both real constraints—protecting cognitive bandwidth while preserving synchronous speed for true ambiguity.',
        },
      ],
      groundTruths: [
        'Alignment comes from clear visibility into blockers and decisions, not attendance.',
        'Deep work requires protected, uninterrupted cognitive blocks.',
        'Live time is precious—spend it on ambiguity, not spoken status.',
      ],
    },

    {
      id: 'w-competitor',
      conceptId: 'first-principles',
      domain: 'work',
      category: 'Product & Strategy',
      title: 'The Competitor Feature Panic',
      hook: 'A rival launches a flashy AI feature and leadership wants a 6-week clone.',
      durationMinutes: 4,
      situation:
        'A major competitor launches a flashy AI analytics assistant. Your sales lead forwards 3 prospect emails mentioning it, and leadership asks engineering to pause the roadmap for 6 weeks to build a matching feature.',
      statements: [
        {
          id: 'wc-1',
          text: 'Prospects mentioning a competitor feature means they need that exact UI.',
          verdict: 'convention',
          explanation:
            'Buyers name familiar solutions; the underlying job-to-be-done is often simpler, like faster weekly reporting.',
        },
        {
          id: 'wc-2',
          text: 'Engineering capacity is finite; 6 weeks here delays reliability fixes by 6 weeks.',
          verdict: 'constraint',
          explanation:
            'Zero-sum math of your current team hours—every detour has a concrete opportunity cost.',
        },
        {
          id: 'wc-3',
          text: 'If we do not match every headline feature, we lose deals.',
          verdict: 'convention',
          explanation:
            'Deals are won on core value and reliability far more often than feature-checklist parity.',
        },
        {
          id: 'wc-4',
          text: 'Existing customers are churning over slow data exports—a verified top-2 churn reason.',
          verdict: 'constraint',
          explanation:
            'Measured empirical reality from your actual revenue base, not speculation.',
        },
      ],
      reconstructionChoices: [
        {
          id: 'wc-c1',
          label: 'Build a pared-down clone of the competitor AI chat sidebar in 4 weeks.',
          archetype: 'analogy',
          feedback:
            'Copies the competitor surface form without validating the underlying buyer need or protecting retention.',
        },
        {
          id: 'wc-c2',
          label: 'Ignore the sales feedback completely and refuse to investigate AI.',
          archetype: 'naive',
          feedback:
            'Dismisses a genuine market signal instead of drilling beneath it to find what buyers actually want.',
        },
        {
          id: 'wc-c3',
          label:
            'Spend 48 hours interviewing those 3 prospects and 5 customers on the exact question they need answered; ship a 1-week lightweight solution while protecting reliability work.',
          archetype: 'first-principles',
          feedback:
            'Separates buyer need from competitor UI while respecting finite engineering hours and verified churn data.',
        },
      ],
      groundTruths: [
        'Customers want an outcome, not necessarily a competitor interface.',
        'Finite team capacity means every reactive build delays proven priorities.',
        'Verified retention data outranks unverified feature panic.',
      ],
    },

    {
      id: 'w-career',
      conceptId: 'first-principles',
      domain: 'work',
      category: 'Career & Negotiation',
      title: 'The Career Growth Plateau',
      hook: 'Everyone says more pay means managing people—which you dread.',
      durationMinutes: 4,
      situation:
        'You have been a strong senior individual contributor for 3 years. You want higher impact and compensation, and everyone tells you the only options are becoming a people manager (which you dread) or jumping to a new company.',
      statements: [
        {
          id: 'wca-1',
          text: 'Compensation grows only through managing more direct reports.',
          verdict: 'convention',
          explanation:
            'Organizations pay for leveraged business outcomes—revenue, risk reduction, critical systems—not headcount alone.',
        },
        {
          id: 'wca-2',
          text: 'Your company has real budget cycles and band structures that govern raises.',
          verdict: 'constraint',
          explanation:
            'Real organizational timing and compensation mechanics you need to plan with, not wish away.',
        },
        {
          id: 'wca-3',
          text: 'Loyalty means waiting quietly for your manager to notice and nominate you.',
          verdict: 'convention',
          explanation:
            'Managers have partial visibility; impact must be legibly linked to company priorities.',
        },
        {
          id: 'wca-4',
          text: 'You have ~45–50 sustainable work hours per week without burning out.',
          verdict: 'constraint',
          explanation:
            'A real personal energy boundary—growth must come from higher leverage, not endless overtime.',
        },
      ],
      reconstructionChoices: [
        {
          id: 'wca-c1',
          label: 'Accept the open team-lead role anyway because it is the standard next rung.',
          archetype: 'analogy',
          feedback:
            'Follows the default corporate script at the expense of your real strengths and long-term sustainability.',
        },
        {
          id: 'wca-c2',
          label: 'Demand a 30% raise next week based on three years of tenure alone.',
          archetype: 'naive',
          feedback:
            'Ignores real budget cycles and fails to anchor compensation to measurable business leverage.',
        },
        {
          id: 'wca-c3',
          label:
            'Map the 2 highest-value business bottlenecks matching your strengths, propose a scoped 90-day staff-level project tied to the next review cycle, and quietly calibrate market value.',
          archetype: 'first-principles',
          feedback:
            'Directly links your strengths to measurable leverage within real review cycles while keeping options grounded in market facts.',
        },
      ],
      groundTruths: [
        'Compensation follows legible business leverage, not management titles alone.',
        'Budget cycles and sustainable energy are real boundaries to design within.',
        'Making impact visible beats waiting passively to be noticed.',
      ],
    },

    /* ── Personal Life (3) ────────────────────────────────────────────── */
    {
      id: 'p-fitness',
      conceptId: 'first-principles',
      domain: 'personal',
      category: 'Health & Energy',
      title: 'The Broken Fitness Habit',
      hook: 'Another January gym membership abandoned by week three.',
      durationMinutes: 4,
      situation:
        'Every January you sign up for a gym 20 minutes away, plan 5 one-hour workouts a week, and burn out by week three because work runs late and you feel guilty skipping.',
      statements: [
        {
          id: 'pf-1',
          text: 'A workout only counts if it is 60 minutes at a gym.',
          verdict: 'convention',
          explanation:
            'Physiology responds to mechanical tension, elevated heart rate, and consistency—not gym zip codes.',
        },
        {
          id: 'pf-2',
          text: 'Muscles and cardiovascular health adapt to progressive stimulus repeated over months.',
          verdict: 'constraint',
          explanation:
            'Biological reality: steady, repeatable sessions beat sporadic heroic bursts every time.',
        },
        {
          id: 'pf-3',
          text: 'If I miss two days, the week is ruined so I will restart Monday.',
          verdict: 'convention',
          explanation:
            'All-or-nothing calendar framing—your body does not care whether a workout happens on Tuesday or Thursday.',
        },
        {
          id: 'pf-4',
          text: 'My weekday schedule currently leaves unpredictable 25-minute gaps, not clean 90-minute blocks.',
          verdict: 'constraint',
          explanation:
            'Your real present-day time budget once commute and showering are counted honestly.',
        },
      ],
      reconstructionChoices: [
        {
          id: 'pf-c1',
          label: 'Buy a pricier boutique gym membership to create financial accountability.',
          archetype: 'analogy',
          feedback:
            'Leaves the 90-minute time friction intact; financial guilt rarely sustains a habit past month one.',
        },
        {
          id: 'pf-c2',
          label: 'Commit to waking up at 4:45am every day even though you sleep at midnight.',
          archetype: 'naive',
          feedback:
            'Violates basic biological sleep needs, triggering rapid exhaustion and collapse.',
        },
        {
          id: 'pf-c3',
          label:
            'Keep dumbbells and a mat at home for 20-minute zero-commute sessions 4x a week plus brisk walking calls, optimizing for near-zero friction and multi-month consistency.',
          archetype: 'first-principles',
          feedback:
            'Fits inside your real 25-minute gaps while directly delivering the repeated biological stimulus your body responds to.',
        },
      ],
      groundTruths: [
        'Fitness follows progressive, consistent stimulus—not location or prestige.',
        'Friction is the real enemy; design for your actual weekday gaps.',
        'Recovery and sleep are non-negotiable parts of physical adaptation.',
      ],
    },

    {
      id: 'p-housing',
      conceptId: 'first-principles',
      domain: 'personal',
      category: 'Personal Finance & Living',
      title: 'The Housing & Lifestyle Squeeze',
      hook: 'Stretching to 45% of take-home pay to buy because peers are buying.',
      durationMinutes: 4,
      situation:
        'You feel pressure to stretch your budget to buy a 3-bedroom house in an expensive neighborhood because peers your age are buying, even though the mortgage would eat 45% of your take-home pay.',
      statements: [
        {
          id: 'ph-1',
          text: 'Renting is always throwing money away.',
          verdict: 'convention',
          explanation:
            'Ignores unrecoverable ownership costs: mortgage interest, property tax, maintenance, and down-payment opportunity cost.',
        },
        {
          id: 'ph-2',
          text: 'Housing costs above ~30–35% of net income sharply reduce monthly margin and optionality.',
          verdict: 'constraint',
          explanation:
            'Simple household cash-flow arithmetic—high fixed costs squeeze savings and stress tolerance.',
        },
        {
          id: 'ph-3',
          text: 'We need a guest room and formal dining room right now for holidays twice a year.',
          verdict: 'convention',
          explanation:
            'Paying 365 days a year for space used 6 days a year—a nearby hotel for guests costs a tiny fraction.',
        },
        {
          id: 'ph-4',
          text: 'Short commute and walkability measurably affect daily stress and free time.',
          verdict: 'constraint',
          explanation:
            'Daily time and energy math compounds every single weekday.',
        },
      ],
      reconstructionChoices: [
        {
          id: 'ph-c1',
          label: 'Stretch to the maximum pre-approved mortgage so you do not fall behind peers.',
          archetype: 'analogy',
          feedback:
            'Optimizes for social optics while trapping monthly cash flow and career flexibility.',
        },
        {
          id: 'ph-c2',
          label: 'Move 90 minutes outside the city purely for the lowest price per square foot.',
          archetype: 'naive',
          feedback:
            'Violates the daily commute constraint—trading money for 15 hours a week of exhausting transit.',
        },
        {
          id: 'ph-c3',
          label:
            'Price your true daily needs (location, quiet workspace, savings margin) on a rent-vs-buy sheet; rent a well-located 2-bedroom or buy smaller with strong monthly savings until ownership math truly wins.',
          archetype: 'first-principles',
          feedback:
            'Starts from household cash-flow math and daily quality of life rather than social timelines.',
        },
      ],
      groundTruths: [
        'Compare total unrecoverable costs of renting vs. owning—not slogans.',
        'Monthly financial margin buys calm, resilience, and compounding options.',
        'Pay for space you use daily, not rooms reserved for twice a year.',
      ],
    },

    {
      id: 'p-weekend',
      conceptId: 'first-principles',
      domain: 'personal',
      category: 'Time, Rest & Relationships',
      title: 'The Exhausting Weekend Paradox',
      hook: 'Saturday vanishes into chores and polite plans; Sunday brings dread.',
      durationMinutes: 4,
      situation:
        'You look forward to weekends all week, yet Saturday vanishes into chores, errands, and polite social plans—and by Sunday evening you feel dread and exhaustion instead of restoration.',
      statements: [
        {
          id: 'pw-1',
          text: 'Good friends and family say yes to every invitation.',
          verdict: 'convention',
          explanation:
            'Warm, honest boundaries preserve relationships far better than resentful, drained attendance.',
        },
        {
          id: 'pw-2',
          text: 'Cognitive and emotional recovery requires unscheduled, low-obligation time.',
          verdict: 'constraint',
          explanation:
            'Your nervous system needs genuine decompression, not simply swapping work tasks for personal errands.',
        },
        {
          id: 'pw-3',
          text: 'Errands and cleaning belong on Saturday morning.',
          verdict: 'convention',
          explanation:
            'A legacy habit—delivery, weekday micro-batches, or simplifying can move chores off prime rest hours.',
        },
        {
          id: 'pw-4',
          text: 'There are only 48 hours between Friday evening and Sunday night.',
          verdict: 'constraint',
          explanation:
            'A fixed clock: every optional commitment directly crowds out restoration.',
        },
      ],
      reconstructionChoices: [
        {
          id: 'pw-c1',
          label: 'Wake up earlier on Saturday to cram errands in before noon so you can fit every social plan.',
          archetype: 'analogy',
          feedback:
            'Turns your weekend into another tightly scheduled sprint instead of restoring energy.',
        },
        {
          id: 'pw-c2',
          label: 'Cancel all social contact and ignore household chores for a month.',
          archetype: 'naive',
          feedback:
            'Creates social isolation and chore debt that rebounds harder later.',
        },
        {
          id: 'pw-c3',
          label:
            'Protect one unscheduled half-day block first for true recovery, batch essentials into a single 90-minute weekday slot, and choose one deeply energizing social plan per weekend.',
          archetype: 'first-principles',
          feedback:
            'Designs around the 48-hour clock and biological recovery needs while keeping relationships warm and intentional.',
        },
      ],
      groundTruths: [
        'True rest requires unscheduled, obligation-free time—not just "not working."',
        'A 48-hour weekend forces real trade-offs; protect recovery first.',
        'Fewer, wholehearted social commitments beat obligations born of guilt.',
      ],
    },
  ],

  workbench: {
    conceptId: 'first-principles',
    ctaLabel: 'Apply to My Life / Work',
    nudgePrompts: [
      {
        id: 'time-norm',
        label: 'Time norm',
        hint: 'Does this actually need to take as long—or happen as often—as assumed?',
      },
      {
        id: 'social-expectation',
        label: 'Social expectation',
        hint: 'Who said this is required, and have you actually verified they care?',
      },
      {
        id: 'process-habit',
        label: 'Tool / process habit',
        hint: 'Are you doing this step because it is needed, or just because it already exists?',
      },
      {
        id: 'binary-framing',
        label: 'Binary framing',
        hint: 'Is this truly only Option A or Option B, or is there a third path?',
      },
      {
        id: 'sunk-cost',
        label: 'Sunk cost',
        hint: 'If you started fresh today with zero prior investment, would you still choose this?',
      },
    ],
    starterTemplates: {
      work: [
        {
          id: 'wt-bottleneck',
          label: 'Team bottleneck',
          titlePlaceholder: 'Redesigning our weekly product review',
          situationPlaceholder:
            'Example: Our team spends 4 hours every week preparing status slides, yet key blockers still surface late.',
          defaultPathPlaceholder:
            'Example: Add another mid-week sync and ask everyone for more detailed slides.',
        },
        {
          id: 'wt-strategy',
          label: 'Strategy / priority call',
          titlePlaceholder: 'Deciding whether to match a competitor launch',
          situationPlaceholder:
            'Example: Leadership wants to pause core reliability work for 6 weeks to copy a rival feature.',
          defaultPathPlaceholder:
            'Example: Shift the roadmap and build a quick version of the competitor feature.',
        },
        {
          id: 'wt-career',
          label: 'Career move',
          titlePlaceholder: 'Growing my impact without burning out',
          situationPlaceholder:
            'Example: I want higher scope and pay, but feel pressured toward a management track I do not enjoy.',
          defaultPathPlaceholder:
            'Example: Apply for the next open manager title or switch companies purely for a bump.',
        },
        {
          id: 'wt-pricing',
          label: 'Pricing or scope',
          titlePlaceholder: 'Rethinking how we scope and price client projects',
          situationPlaceholder:
            'Example: Hourly billing rewards slowness and causes constant scope friction with clients.',
          defaultPathPlaceholder:
            'Example: Match the hourly rate of nearby agencies and discount 10% to win bids.',
        },
      ],
      personal: [
        {
          id: 'pt-habit',
          label: "Habit that won't stick",
          titlePlaceholder: 'Building a realistic weeknight exercise routine',
          situationPlaceholder:
            'Example: I plan hour-long gym sessions 5x a week, work runs late, and I quit by week three.',
          defaultPathPlaceholder:
            'Example: Pay for a pricier gym or force a 5am alarm to "be more disciplined."',
        },
        {
          id: 'pt-purchase',
          label: 'Major purchase',
          titlePlaceholder: 'Renting vs. stretching to buy a home right now',
          situationPlaceholder:
            'Example: Buying now would take 45% of net income, leaving little margin or flexibility.',
          defaultPathPlaceholder:
            'Example: Stretch to the maximum loan approval because peers my age are buying.',
        },
        {
          id: 'pt-energy',
          label: 'Time & energy drain',
          titlePlaceholder: 'Making weekends genuinely restorative again',
          situationPlaceholder:
            'Example: Errands and polite plans eat both days, leaving me exhausted by Sunday night.',
          defaultPathPlaceholder:
            'Example: Wake up earlier Saturday to squeeze chores in before social plans.',
        },
        {
          id: 'pt-boundary',
          label: 'Relationship boundary',
          titlePlaceholder: 'Saying no without guilt to recurring obligations',
          situationPlaceholder:
            'Example: I keep agreeing to commitments out of habit even when they leave me resentful.',
          defaultPathPlaceholder:
            'Example: Keep saying yes to avoid awkward conversations, then quietly burn out.',
        },
      ],
    },
    truthGroundings: [
      'Physics / Math',
      'Biology / Energy',
      'Budget / Time',
      'Verified Fact',
      'Binding Commitment',
    ],
  },
};
