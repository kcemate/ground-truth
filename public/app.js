(() => {
  'use strict';

  const STORAGE_KEY = 'cairn-v1-sunlit';
  const RING_CIRCUMFERENCE = 2 * Math.PI * 14; // r=14 => ~87.96

  // =========================================================================
  // Module 1 Curriculum — First Principles (5 Crisp Single-Story PDF Stones)
  // =========================================================================

  const FP_SESSIONS = [
    {
      id: 'fp-late-morning',
      module: 'first-principles',
      step: 1,
      title: 'Ask Why Until You Hit the Bottom',
      scenario: 'Late for Work Every Morning',
      domain: 'Personal',
      hook: 'Dig past "I need a louder alarm" to a five-second fix.',
      icon: 'clock',
      story:
        'You arrive late to work three mornings a week. Buying a louder alarm clock or blaming your personality has not changed a thing.',
      tool: 'whys',
      whys: [
        { tag: 'Problem', text: 'Late for work three mornings a week' },
        { tag: 'Why #1', text: 'I leave the front door ten minutes late' },
        { tag: 'Why #2', text: 'I spend ten minutes hunting for keys, wallet, and badge' },
        { tag: 'Root cause', text: 'Keys and badge have no fixed spot when I walk home' }
      ],
      blocks: [
        {
          id: 'lm-1',
          text: "I'm just naturally disorganized—that's simply part of my personality.",
          kind: 'habit',
          tone: 'coral',
          aha: 'Labels feel true—like "I am bad at maths" after one bad test at age 12—but they are unchecked assumptions.'
        },
        {
          id: 'lm-2',
          text: 'Buying a louder alarm clock or waking up 30 minutes earlier will solve it.',
          kind: 'habit',
          tone: 'butter',
          aha: 'Fixing the surface symptom just gives you thirty extra minutes to lose your keys.'
        },
        {
          id: 'lm-3',
          text: 'I actually lose eight to ten minutes each morning hunting for keys, wallet, and badge.',
          kind: 'fact',
          tone: 'peach',
          aha: 'Solid ground. Only count something as a fact if you can verify it yourself.'
        },
        {
          id: 'lm-4',
          text: 'Every busy adult has chaotic mornings—there is no simple fix.',
          kind: 'habit',
          tone: 'coral',
          aha: 'Assuming "everyone deals with this" stops you from testing a tiny fix right by the door.'
        },
        {
          id: 'lm-5',
          text: 'My keys, wallet, and badge have no single landing spot when I walk inside.',
          kind: 'fact',
          tone: 'butter',
          aha: 'Solid ground. Stop asking "why?" the moment you hit something you can change directly.'
        }
      ],
      moves: [
        {
          id: 'a',
          title: 'Set three louder alarms 30 minutes earlier and try harder to rush out the door',
          sub: 'Push harder on willpower without fixing the bottleneck.',
          correct: false,
          feedback: 'Waking up earlier does not give your keys a home—you still hunt for them groggier.'
        },
        {
          id: 'b',
          title: 'Put one bowl right beside the front door and drop keys, wallet, and badge in it the second you walk home',
          sub: 'Removes the exact root cause in five seconds a day.',
          correct: true
        },
        {
          id: 'c',
          title: 'Download a morning-routine app and build a 12-step weekday checklist',
          sub: 'Add a complex system on top of a simple friction.',
          correct: false,
          feedback: 'A 12-step app adds more work when one bowl solves the real cause directly.'
        }
      ],
      takeaway:
        'When a problem keeps happening, ask "why?" until you hit one concrete thing you can change directly.'
    },
    {
      id: 'fp-friday-report',
      module: 'first-principles',
      step: 2,
      title: 'Compare It to the Minimum',
      scenario: 'The 10-Page Friday Report',
      domain: 'Work',
      hook: 'Three hours every Friday for three numbers your boss checks.',
      icon: 'compass',
      story:
        'Every Friday afternoon you spend over three hours writing and formatting a 10-page team report—even though your manager only checks three numbers on page one.',
      blocks: [
        {
          id: 'fr-1',
          text: 'The Friday update must be a 10-page report because the person before me built it that way.',
          kind: 'habit',
          tone: 'coral',
          aha: "Like cutting both ends off a ham because Grandmother's pan was too small three generations ago—inherited limits outlive their reason."
        },
        {
          id: 'fr-2',
          text: 'Asking "why do we still write ten pages?" will make me look lazy or naive.',
          kind: 'habit',
          tone: 'butter',
          aha: 'Expect to feel awkward asking the basic question—and notice how often nobody actually has an answer.'
        },
        {
          id: 'fr-3',
          text: 'My manager only uses three numbers on page one to make Monday decisions.',
          kind: 'fact',
          tone: 'peach',
          aha: 'Solid ground. Look at what actually does the real job, not what fills the page.'
        },
        {
          id: 'fr-4',
          text: 'Longer, denser reports prove I am working hard and understand every detail.',
          kind: 'habit',
          tone: 'coral',
          aha: 'Feynman’s rule: extra pages and fancy wording often hide clarity instead of proving understanding.'
        },
        {
          id: 'fr-5',
          text: 'Pulling those three checked numbers and two short notes takes twenty minutes.',
          kind: 'fact',
          tone: 'butter',
          aha: 'Solid ground. Now you have the true minimum to compare against your three-hour routine.'
        }
      ],
      moves: [
        {
          id: 'a',
          title: 'Keep all ten pages, but build a faster template to trim writing time from three hours to two',
          sub: 'Optimize the inherited format.',
          correct: false,
          feedback: 'Making nine unread pages faster still wastes two hours every Friday.'
        },
        {
          id: 'b',
          title: 'Ask your manager if a 20-minute, 3-number summary covers what they need—and drop the nine unused pages',
          sub: 'Matches the smallest version that still does the job.',
          correct: true
        },
        {
          id: 'c',
          title: 'Quietly stop sending the report next Friday without mentioning it',
          sub: 'Drop the output without checking the real need.',
          correct: false,
          feedback: 'Your manager still genuinely needs those three numbers—keep the minimum, drop the padding.'
        }
      ],
      takeaway:
        'For anything eating hours every week, find the smallest version that still does the job—then ask why you are doing more.'
    },
    {
      id: 'fp-mark-fit',
      module: 'first-principles',
      step: 3,
      title: 'Rebuild From Solid Ground',
      scenario: 'Mark\'s "No Time to Get Fit"',
      domain: 'Personal',
      hook: 'Six hours a week at the gym vs. one hour at home.',
      icon: 'bolt',
      story:
        'Mark says he has no time to get fit. When he pictures getting fit, he sees driving to a gym, changing, working out for an hour, and showering—six hours a week he does not have.',
      blocks: [
        {
          id: 'mf-1',
          text: 'Getting fit requires a gym membership, a commute, and one-hour workouts four days a week.',
          kind: 'habit',
          tone: 'butter',
          aha: 'Mark copied the standard gym package (~6 hours/week), then concluded getting fit was impossible.'
        },
        {
          id: 'mf-2',
          text: 'Muscles grow stronger from progressive resistance—they do not know whether you are in a gym or at home.',
          kind: 'fact',
          tone: 'peach',
          aha: 'Solid ground. Aristotle’s first principle: question every belief except the physical facts at the bottom.'
        },
        {
          id: 'mf-3',
          text: 'A 20-minute home workout is too short to count as real fitness.',
          kind: 'habit',
          tone: 'coral',
          aha: 'Your body responds to consistent resistance and effort, not commute time or monthly fees.'
        },
        {
          id: 'mf-4',
          text: 'Your heart gets stronger whenever you push steady effort a few times each week.',
          kind: 'fact',
          tone: 'butter',
          aha: 'Solid ground. Once you have the real facts, design your answer from them alone.'
        },
        {
          id: 'mf-5',
          text: 'It is better to wait until next quarter when work slows down and six gym hours open up.',
          kind: 'habit',
          tone: 'peach',
          aha: 'Waiting for six free hours guarantees doing zero movement all season.'
        }
      ],
      moves: [
        {
          id: 'a',
          title: 'Join a 24-hour gym closer to the office and promise to wake up at 5 AM four days a week',
          sub: 'Keep the 6-hour package and try to force it in.',
          correct: false,
          feedback: 'Squeezing a 6-hour routine into a full week usually snaps by week three.'
        },
        {
          id: 'b',
          title: 'Rebuild from the facts: 20 minutes of progressive bodyweight strength at home, 3 times a week (1 hour total)',
          sub: 'What Mark did—turning a 6-hour barrier into a 1-hour habit.',
          correct: true
        },
        {
          id: 'c',
          title: 'Book an expensive personal trainer once a month so at least one workout feels intense',
          sub: 'Trade steady repetition for one big session.',
          correct: false,
          feedback: 'Muscles and cardio respond to weekly repetition, not one brutal hour a month.'
        }
      ],
      takeaway:
        'Strip a "no time" problem down to physical facts, then rebuild from scratch—Mark turned a 6-hour obstacle into 1 hour a week at home.'
    },
    {
      id: 'fp-sara-course',
      module: 'first-principles',
      step: 4,
      title: 'Find the Real Goal',
      scenario: "Sara's $40,000 Course",
      domain: 'Work',
      hook: 'A two-year marketing degree vs. proof she can win customers.',
      icon: 'scale',
      story:
        'Sara works in customer service and wants to switch into marketing. She assumes she needs to borrow $40,000 and spend two years earning a marketing qualification first.',
      blocks: [
        {
          id: 'sc-1',
          text: 'To move from customer service into marketing, I need a $40,000, two-year qualification first.',
          kind: 'habit',
          tone: 'coral',
          aha: 'People do not want a drill—they want a hole in the wall. A $40,000 degree is just one expensive drill.'
        },
        {
          id: 'sc-2',
          text: 'Hiring managers actually want proof that I can bring real customers through the door.',
          kind: 'fact',
          tone: 'peach',
          aha: 'Solid ground. Always state the real goal without naming any specific degree or tool.'
        },
        {
          id: 'sc-3',
          text: 'Every job listing mentions a degree, so no manager will interview me without one.',
          kind: 'habit',
          tone: 'butter',
          aha: 'Job listings copy standard templates—concrete, measured customer results jump straight past checklists.'
        },
        {
          id: 'sc-4',
          text: 'A local business would gladly let me run a small, real marketing campaign for free.',
          kind: 'fact',
          tone: 'butter',
          aha: 'Solid ground. Real clicks, real leads, and measured results beat classroom case studies.'
        },
        {
          id: 'sc-5',
          text: 'Taking out loans for two years of classes is the safest, most respectable route.',
          kind: 'habit',
          tone: 'peach',
          aha: 'Copying the respectable route can cost $40,000 and two years before you even prove you enjoy the work.'
        }
      ],
      moves: [
        {
          id: 'a',
          title: 'Take a student loan for the two-year marketing qualification so her resume looks traditional',
          sub: 'Buy the most expensive drill on the shelf.',
          correct: false,
          feedback: 'You spend $40,000 and two years without yet having a single live campaign result.'
        },
        {
          id: 'b',
          title: 'Spend six months collecting five online badges before talking to any real business',
          sub: 'Swap one set of certificates for another.',
          correct: false,
          feedback: 'Certificates still lack what hiring managers actually care about: proof you won real customers.'
        },
        {
          id: 'c',
          title: 'Run a free marketing campaign for a local business, measure the customers it brings in, and bring that proof to interviews',
          sub: 'What Sara did—hitting the real goal directly at almost zero cost.',
          correct: true
        }
      ],
      takeaway:
        'Write down the real goal without naming a tool. Sara skipped a $40,000 course by bringing proof she could win real customers.'
    },
    {
      id: 'fp-cake-test',
      module: 'first-principles',
      step: 5,
      title: 'Test Before You Trust It',
      scenario: 'The $30 Home Cake Plan',
      domain: 'Work',
      hook: 'Check the one risky belief cheaply before quitting your job.',
      icon: 'sun',
      story:
        'Friends rave about your homemade cakes, and you are tempted to quit your job and rent a kitchen to sell them for $30 each. First check the 3 Gates—then peel the plan.',
      tool: 'gates',
      gates: [
        { id: 'stuck', label: 'Stuck on usual answers', reason: 'Standard bakery leases cost far too much to copy blindly.' },
        { id: 'big', label: 'Big & hard to undo', reason: 'Quitting a steady paycheck and signing a lease is expensive to reverse.' },
        { id: 'copied', label: 'Everyone copies without knowing why', reason: 'Many food founders build a brand and storefront before proving buyers will pay $30.' }
      ],
      blocks: [
        {
          id: 'ct-1',
          text: 'Friends love my cakes for free, so local strangers will gladly pay $30 each.',
          kind: 'habit',
          tone: 'coral',
          aha: 'Compliments from friends are free. Real strangers paying $30 is the untested belief your whole plan depends on.'
        },
        {
          id: 'ct-2',
          text: 'To launch properly, I need to quit my job, rent a kitchen, and print full packaging first.',
          kind: 'habit',
          tone: 'butter',
          aha: 'Like Elon Musk splitting a rocket into raw materials (~2% of the price), separate essential costs from borrowed overhead.'
        },
        {
          id: 'ct-3',
          text: 'My entire business plan fails if local shoppers will not actually pay $30 for a cake.',
          kind: 'fact',
          tone: 'peach',
          aha: 'Solid ground. Find the single belief your plan rests on most—and test that one first.'
        },
        {
          id: 'ct-4',
          text: 'Selling from a small weekend market table looks amateur compared to a real storefront.',
          kind: 'habit',
          tone: 'coral',
          aha: 'A cheap weekend test protects your paycheck; a polished storefront built on a guess risks everything.'
        },
        {
          id: 'ct-5',
          text: 'I can bake twenty cakes and test real $30 sales at a weekend market for under $150.',
          kind: 'fact',
          tone: 'butter',
          aha: 'Solid ground. One Saturday of real strangers handing over $30 beats six months of guessing.'
        }
      ],
      moves: [
        {
          id: 'a',
          title: 'Quit your job, sign a commercial kitchen lease, and launch with paid ads next month',
          sub: 'Bet everything before testing the core belief.',
          correct: false,
          feedback: 'If shoppers hesitate at $30, you are locked into rent with no paycheck.'
        },
        {
          id: 'b',
          title: 'Post a poll to 50 friends asking if they would theoretically buy a $30 cake',
          sub: 'Gather polite opinions instead of real behavior.',
          correct: false,
          feedback: 'Friends say yes in polls far more easily than strangers pull out $30 cash.'
        },
        {
          id: 'c',
          title: 'Bake a small batch and test real $30 sales at a weekend market a few Saturdays before quitting your job',
          sub: 'Proves the riskiest belief cheaply while keeping your safety net.',
          correct: true
        }
      ],
      takeaway:
        'Find the one belief your new plan depends on most, and test it in a small, cheap way before you commit.'
    }
  ];

  // =========================================================================
  // Module 2 Curriculum — Second-Order Thinking (5 Single-Story Stones)
  // =========================================================================

  // =========================================================================
  // Module 1B Curriculum — First Principles Part 2: Mastery (5 Iconic Stones)
  // =========================================================================

  const FP2_SESSIONS = [
    {
      id: 'fp2-wright-number',
      module: 'first-principles-part-2',
      step: 1,
      title: 'Check the Source, Not the Crowd',
      scenario: "The Wright Brothers' 140-Year Number",
      domain: 'Work',
      hook: 'Every textbook copied a 1759 number—until a 6-foot wooden wind tunnel proved it wrong.',
      icon: 'compass',
      story:
        'In 1901, Wilbur and Orville Wright built a glider using the same lift formula every engineer trusted. It lifted only a third as much as the books promised—because every book had copied John Smeaton’s 1759 number for 140 years.',
      tool: 'frhg',
      frhgClaims: [
        {
          id: 'c1',
          text: 'Moving air pushes on a flat wing at Smeaton’s printed 1759 number—every textbook cites it.',
          answer: 'G',
          note: 'Guess (G)! A printed number copied for 140 years feels like a fact until you measure it yourself.'
        },
        {
          id: 'c2',
          text: 'A day has twenty-four hours—no schedule can add a twenty-fifth.',
          answer: 'F',
          note: 'Checked Fact (F)! Nature fixes this—you work around it, not against it.'
        },
        {
          id: 'c3',
          text: 'Ten colleagues told me the contract requires a two-year minimum, though I have not read it.',
          answer: 'G',
          note: 'Guess (G)! Hearing the same claim from ten people is still one source until you read the actual text.'
        },
        {
          id: 'c4',
          text: 'You read Clause 4 of the written contract yourself: it requires 30 days’ notice, not 90.',
          answer: 'R',
          note: 'Written Rule (R)! Because you read the exact wording yourself, you know what it truly requires.'
        }
      ],
      blocks: [
        {
          id: 'wb-1',
          text: 'If ten experts and every printed textbook repeat the same lift number, it must be true.',
          kind: 'habit',
          tone: 'coral',
          aha: 'Hearing the same claim from ten people is not checking—all ten may have heard it from the same 1759 source.'
        },
        {
          id: 'wb-2',
          text: 'Our glider barely lifted because building aeroplanes simply takes a massive government budget.',
          kind: 'habit',
          tone: 'butter',
          aha: 'Jumping to a copied excuse ("it costs too much") hides the broken number inside the formula.'
        },
        {
          id: 'wb-3',
          text: 'Field measurements on our 1901 glider show actual lift is far below the published table.',
          kind: 'fact',
          tone: 'peach',
          aha: 'Solid ground (F). Direct measurements you took yourself outrank 140 years of copied print.'
        },
        {
          id: 'wb-4',
          text: 'Wait until university professors publish a revised aerodynamics textbook before trying again.',
          kind: 'habit',
          tone: 'coral',
          aha: 'Copying waits for permission. Checking goes straight to the source.'
        },
        {
          id: 'wb-5',
          text: 'A six-foot wooden box with a fan can test 200 small model wings in one autumn for almost nothing.',
          kind: 'fact',
          tone: 'butter',
          aha: 'Solid ground (F). The Wrights built their own wind tunnel, got true numbers, and flew in 1903.'
        }
      ],
      moves: [
        {
          id: 'a',
          title: 'Ask ten more veteran glider builders which printed lift table they rely on',
          sub: 'Survey the crowd to build confidence in the standard formula.',
          correct: false,
          feedback: 'All ten may have read the same printed source. Crowd agreement is not a check.'
        },
        {
          id: 'b',
          title: 'Build a cheap six-foot wind tunnel, measure 200 model wings yourself, and redesign from your own numbers',
          sub: 'Go straight to the physical source instead of trusting copied print.',
          correct: true
        },
        {
          id: 'c',
          title: 'Keep the 1759 formula and simply make the glider wings twice as big to compensate',
          sub: 'Patch the symptom while leaving the wrong number untouched.',
          correct: false,
          feedback: 'Scaling up a broken assumption makes the craft heavier and harder to control.'
        }
      ],
      takeaway:
        'To check a belief, go to its source—measure it, read the document, or ask the decision-maker. Ten people repeating one source is still zero checks.'
    },
    {
      id: 'fp2-mclean-container',
      module: 'first-principles-part-2',
      step: 2,
      title: 'Strip the Solution From the Goal',
      scenario: "Malcom McLean's Shipping Container",
      domain: 'Work',
      hook: 'Cut port loading from $5.83 a ton to 16¢ by asking what the goal is actually for.',
      icon: 'stack',
      story:
        'In the 1950s, shipping lines tried to run ships faster and cheaper—yet ships still sat at docks for days while crews loaded crates one by one at $5.83 a ton. Trucking owner Malcom McLean asked a simpler question.',
      tool: 'goal',
      goalRungs: [
        {
          id: 'r0',
          tag: 'Too Early',
          text: 'Run ships more cheaply',
          note: 'Too early! "Ships" hides the standard method right inside your goal, trapping you inside old fixes.'
        },
        {
          id: 'r1',
          tag: 'Still a Method',
          text: 'Load crates onto ships faster',
          note: 'Still too narrow! You are still assuming workers must unpack and restack individual crates at the port.'
        },
        {
          id: 'r2',
          tag: 'Stop Here ✓',
          text: 'Get goods from factory to customer for less',
          sweetSpot: true,
          note: 'Real Goal ✓! It tells you exactly how to measure success—with zero method or vehicle named inside it.'
        },
        {
          id: 'r3',
          tag: 'Too Far',
          text: 'Make commerce happy and prosperous',
          note: 'Too far! Like "to be happy", it is true but gives you nothing concrete to measure or design.'
        }
      ],
      blocks: [
        {
          id: 'mc-1',
          text: 'We are in the shipping business, so our goal is to make ships faster and cheaper to run.',
          kind: 'habit',
          tone: 'coral',
          aha: 'Check the nouns in your goal: naming "ships" locks you into the standard solution.'
        },
        {
          id: 'mc-2',
          text: 'Cargo has always been unloaded crate by crate from trucks and stacked by hand in the ship hold.',
          kind: 'habit',
          tone: 'butter',
          aha: 'A three-sign copy: everyone does it, it feels like common sense, and it is "how shipping is supposed to work".'
        },
        {
          id: 'mc-3',
          text: 'Most of the $5.83-a-ton cost and days of delay happen while handling individual crates at the port.',
          kind: 'fact',
          tone: 'peach',
          aha: 'Solid ground (F). Splitting the cost on paper shows the biggest number is sitting right on the dock.'
        },
        {
          id: 'mc-4',
          text: 'The customer only cares that goods arrive safely from the factory for less money—not how they are packed.',
          kind: 'fact',
          tone: 'butter',
          aha: 'Solid ground (F). A solution-free goal frees you to pack one sealed metal box at the factory.'
        },
        {
          id: 'mc-5',
          text: 'Truck trailers belong on highways and ships belong at sea—mixing the two breaks industry custom.',
          kind: 'habit',
          tone: 'coral',
          aha: 'Custom can change. Lifting the trailer box straight off its wheels onto a ship dropped loading to 16 cents a ton.'
        }
      ],
      moves: [
        {
          id: 'a',
          title: 'Design faster diesel engines and hire larger dock crews to load crates quicker',
          sub: 'Optimize the standard ship-running solution.',
          correct: false,
          feedback: 'Faster ships still sit idle at port paying $5.83 a ton to stack individual crates.'
        },
        {
          id: 'b',
          title: 'Pack goods into sealed metal trailer boxes at the factory and crane the whole box onto ships and trucks',
          sub: 'Stop handling items one by one—cut loading from $5.83 to 16¢ a ton.',
          correct: true
        },
        {
          id: 'c',
          title: 'Ask "what is it for?" six more times until the goal is "make customers happy"',
          sub: 'Keep zooming out until the mission sounds inspiring.',
          correct: false,
          feedback: 'Going too far gives you a slogan instead of a measurable goal you can build toward.'
        }
      ],
      takeaway:
        'Write your goal with no product, tool, or method hiding inside it—and stop at the last answer that still tells you what success looks like.'
    },
    {
      id: 'fp2-fosbury-flop',
      module: 'first-principles-part-2',
      step: 3,
      title: 'Sort Nature, Rules & Leftover Habits',
      scenario: 'Dick Fosbury & the 1968 High Jump',
      domain: 'Personal',
      hook: 'The sand pit was gone for years, yet almost everyone still jumped as if landing hurt.',
      icon: 'spark',
      story:
        'For decades, high jumpers crossed the bar feet-first or face-down so they would not injure their backs in sand pits. When thick foam mats replaced sand in the 1960s, the reason vanished—yet almost nobody changed.',
      tool: 'limit',
      limitBranches: [
        {
          id: 'gone',
          cond: 'Reason is gone',
          action: 'Drop the limit',
          note: 'Thick foam mats replaced sand pits, so landing on your back no longer hurt. Dropping the leftover habit won Olympic gold.'
        },
        {
          id: 'applies',
          cond: 'Reason still applies',
          action: 'Keep it as a fact',
          note: 'Gravity pulling you down (Nature) and taking off from one foot (Written Rule) still apply—build around them.'
        },
        {
          id: 'unknown',
          cond: 'No reason found',
          action: 'Ask, then test',
          note: 'Do not assume there is no reason! Ask the person who has been there longest: "What was the reason for doing it this way?"'
        }
      ],
      blocks: [
        {
          id: 'ff-1',
          text: 'Every serious high jumper crosses the bar face-down or feet-first—going backwards looks ridiculous.',
          kind: 'habit',
          tone: 'coral',
          aha: 'People copy what they see, not why it started. When the reason disappears, the habit marches on.'
        },
        {
          id: 'ff-2',
          text: 'Gravity pulls every jumper back down to earth after takeoff.',
          kind: 'fact',
          tone: 'peach',
          aha: 'Solid ground (Nature). What nature fixes cannot be negotiated—your technique must work with physics.'
        },
        {
          id: 'ff-3',
          text: 'The written rulebook only requires taking off from one foot—it says nothing about which way you face.',
          kind: 'fact',
          tone: 'butter',
          aha: 'Solid ground (Written Rule). Reading the actual wording often reveals far more freedom than custom claims.'
        },
        {
          id: 'ff-4',
          text: 'Because nobody can explain why we still jump face-down, we should throw out all safety rules immediately.',
          kind: 'habit',
          tone: 'coral',
          aha: 'Careful! Not knowing the reason does not prove there is none. Always check why a limit exists before dropping it.'
        },
        {
          id: 'ff-5',
          text: 'Thick foam landing mats now cushion a jumper’s shoulders safely on every landing.',
          kind: 'fact',
          tone: 'peach',
          aha: 'Solid ground (Checked Fact). The old sand-pit reason is gone—clearing backwards keeps your center of mass lower.'
        }
      ],
      moves: [
        {
          id: 'a',
          title: 'Keep training the classic face-down straddle harder since Olympic champions still use it',
          sub: 'Copy proven form so you do not look strange at meets.',
          correct: false,
          feedback: 'You are optimizing a leftover sand-pit habit after foam mats removed its original reason.'
        },
        {
          id: 'b',
          title: 'Take off from two feet instead to jump even higher over the bar',
          sub: 'Ignore every rule and invent from scratch.',
          correct: false,
          feedback: 'Taking off from one foot is a real written rule (R), not a habit—violating it disqualifies the jump.'
        },
        {
          id: 'c',
          title: 'Keep the one-foot written rule, drop the leftover face-down habit, and test arching backwards onto the foam mat',
          sub: 'Follow nature + written rules, drop the expired custom.',
          correct: true
        }
      ],
      takeaway:
        'If a limit is not fixed by nature, a written rule you read, or your real goal, check why it started—if the reason is gone, drop it.'
    },
    {
      id: 'fp2-ohno-therefore',
      module: 'first-principles-part-2',
      step: 4,
      title: 'Catch the Two "Why?" Traps',
      scenario: "Taiichi Ohno's Stopped Factory Machine",
      domain: 'Work',
      hook: 'Don’t stop at blaming a person or "the economy"—read your chain backwards with "therefore".',
      icon: 'clock',
      story:
        'A Toyota factory machine stops dead. Stopping at the first answer just swaps a fuse; stopping at "someone was careless" or "management is cheap" fixes nothing. Trace five levels down—then read backwards with "therefore".',
      tool: 'whys',
      showTraps: true,
      whys: [
        { tag: 'Problem', text: 'The factory machine stopped running' },
        { tag: 'Why #1', text: 'It overloaded and blew a fuse' },
        { tag: 'Why #2', text: 'A bearing was not getting enough oil' },
        { tag: 'Why #3', text: 'The oil pump shaft was worn and rattling' },
        { tag: 'Root cause', text: 'The pump had no strainer, so metal scraps got inside' }
      ],
      thereforeChain: [
        'The pump had no strainer',
        'therefore metal scraps got inside',
        'therefore the pump shaft wore down',
        'therefore the bearing ran dry and overloaded',
        'therefore the fuse blew and stopped the machine ✓'
      ],
      blocks: [
        {
          id: 'oh-1',
          text: 'The machine stopped because an operator was careless during maintenance.',
          kind: 'habit',
          tone: 'coral',
          aha: 'Trap #1: Stopping at a person only tells you who stood closest. Ask what made the mistake possible.'
        },
        {
          id: 'oh-2',
          text: 'Machines simply wear out in a tough economy where budgets are tight—nothing we can do.',
          kind: 'habit',
          tone: 'butter',
          aha: 'Trap #2: Stopping at a cause too big to change. Back up one step and find a cause you can change.'
        },
        {
          id: 'oh-3',
          text: 'Replacing the blown fuse restarts the machine today, so the problem is solved.',
          kind: 'habit',
          tone: 'coral',
          aha: 'Stopping at Why #1 guarantees the fuse will blow again in a few months.'
        },
        {
          id: 'oh-4',
          text: 'Inspection shows metal scraps entered the unstrained oil pump and wore down its shaft.',
          kind: 'fact',
          tone: 'peach',
          aha: 'Solid ground (F). Concrete, verified, and directly changeable.'
        },
        {
          id: 'oh-5',
          text: 'Reading the chain backwards with "therefore" confirms each link causes the next all the way to the blown fuse.',
          kind: 'fact',
          tone: 'butter',
          aha: 'Solid ground (F). If any "therefore" step fails to follow, that exact link is where to look again.'
        }
      ],
      moves: [
        {
          id: 'a',
          title: 'Reprimand the floor operator and post a "Be More Careful" reminder sign beside the machine',
          sub: 'Hold the closest person accountable.',
          correct: false,
          feedback: 'Blaming a person leaves metal scraps flowing straight into the pump.'
        },
        {
          id: 'b',
          title: 'Stock extra fuses next to the machine so technicians can swap them in two minutes',
          sub: 'Make the surface symptom faster to patch.',
          correct: false,
          feedback: 'Fast fuse swaps treat Why #1 while the worn shaft keeps destroying the pump.'
        },
        {
          id: 'c',
          title: 'Fit a simple strainer onto the oil pump so metal scraps can never enter the shaft again',
          sub: 'Fix the verified, changeable root cause confirmed by the backward "therefore" test.',
          correct: true
        }
      ],
      takeaway:
        'Never stop asking "why?" at a person or a cause too big to change—and read your answers backwards with "therefore" to catch broken links.'
    },
    {
      id: 'fp2-feynman-chain',
      module: 'first-principles-part-2',
      step: 5,
      title: 'Shorten the Chain & Design a Small Test',
      scenario: "The 35% Plan & Feynman's Ice-Water Seal",
      domain: 'Work',
      hook: 'Ten 90% steps only give a 35% chance—test your make-or-break belief small and upfront.',
      icon: 'rocket',
      story:
        'A brilliant new 10-step plan where you are 90% sure of each step only has a 35% chance of working overall. And before the 1986 Challenger launch, one clamp and a glass of iced water could have tested the most critical belief in seconds.',
      tool: 'chain',
      blocks: [
        {
          id: 'fc-1',
          text: 'Our 10-step plan is rock solid because we are 90% confident in every single step.',
          kind: 'habit',
          tone: 'coral',
          aha: 'Chances multiply: 0.9¹⁰ is only 35%! Fewer steps beat thinking harder about ten fragile ones.'
        },
        {
          id: 'fc-2',
          text: 'Start by testing the easiest belief on our list first so the team gets a quick win.',
          kind: 'habit',
          tone: 'butter',
          aha: 'A good test targets the belief your plan depends on MOST—even when another belief is easier to test.'
        },
        {
          id: 'fc-3',
          text: 'Write down what "go ahead" and "drop the route" look like BEFORE running the test.',
          kind: 'fact',
          tone: 'peach',
          aha: 'Solid ground (F). After weeks of work, you will try to explain away a bad test unless the threshold is written upfront.'
        },
        {
          id: 'fc-4',
          text: 'Ask people whether they WOULD pay for our new idea instead of asking them to actually pay.',
          kind: 'habit',
          tone: 'coral',
          aha: 'Saying "yes, I would pay" costs nothing. Test the belief directly—like Feynman clamping rubber in iced water.'
        },
        {
          id: 'fc-5',
          text: 'Keep the standard solution face-down while drafting three routes, then compare differences before spending.',
          kind: 'fact',
          tone: 'butter',
          aha: 'Solid ground (F). Comparing differences reveals whether the standard way is habit or protecting against a real risk.'
        }
      ],
      moves: [
        {
          id: 'a',
          title: 'Keep all 10 steps and spend three extra weeks polishing the slide deck until every step feels 95% sure',
          sub: 'Think harder about a long chain without testing it in reality.',
          correct: false,
          feedback: 'A long untested chain still multiplies hidden failure modes—cut steps first and test directly.'
        },
        {
          id: 'b',
          title: 'Cut the plan to 3 steps, write pass/fail numbers upfront, and run a cheap direct test of the riskiest belief this week',
          sub: 'Shorter chain + small direct test + pre-committed fail rule.',
          correct: true
        },
        {
          id: 'c',
          title: 'Run a quick survey asking 20 friends if they like the idea, then launch the full plan if most say yes',
          sub: 'Test the easiest belief with polite opinions.',
          correct: false,
          feedback: 'Polite "yes" answers cost nothing and leave your make-or-break belief completely untested.'
        }
      ],
      takeaway:
        'Cut fragile steps, test the belief your plan depends on most in a small cheap experiment, and write down your drop-it result before you run it.'
    }
  ];

  const SO_SESSIONS = [
    {
      id: 'so-and-then-what',
      module: 'second-order',
      step: 1,
      title: 'Ask "And Then What?"',
      scenario: 'Quitting on the Spot',
      domain: 'Personal',
      hook: 'Six weeks of rent saved and a resignation email drafted.',
      icon: 'ripple',
      story:
        'After a brutal Tuesday meeting, you have six weeks of rent saved and a resignation email sitting in your drafts. One click sends it tonight.',
      decision: 'Send the resignation email tonight with six weeks of savings',
      rows: [
        {
          label: 'Row 1 · 1st Order (Tonight)',
          prompt: 'What happens straight away if you hit send tonight?',
          choices: [
            {
              text: 'Your manager apologizes right away and fixes the whole team culture',
              valence: '+',
              correct: false,
              nudge: 'Hoping a sudden quit transforms a broken team overnight is wishful thinking.'
            },
            {
              text: 'A sudden wave of relief and control after months of tension',
              valence: '+',
              correct: true,
              aha: 'First-order relief feels loud and clean tonight. Most people stop thinking right here.'
            },
            {
              text: 'Instant regret—you feel zero relief even for five minutes',
              valence: '-',
              correct: false,
              nudge: 'Actually, Day 1 usually feels great—that brief high is exactly why rushed quits feel so tempting.'
            }
          ]
        },
        {
          label: 'Row 2 · 2nd Order (Weeks & months later)',
          prompt: 'And then what? Look six to eight weeks down the road.',
          choices: [
            {
              text: 'With your track record, recruiters line up strong offers inside two weeks',
              valence: '+',
              correct: false,
              nudge: 'Even strong candidates face 2–4 month interview loops once you include scheduling and offers.'
            },
            {
              text: 'Your manager probably counter-offers once they realize you are serious',
              valence: '+',
              correct: false,
              nudge: 'Even if they counter, staying after a dramatic walkout rarely repairs trust.'
            },
            {
              text: 'The job hunt drags past six weeks and your rent cushion starts running thin',
              valence: '-',
              correct: true,
              aha: 'Garrett Hardin: ask "and then what?" at least three times before any move you cannot easily undo.'
            }
          ]
        },
        {
          label: 'Row 3 · 3rd Order (Next year)',
          prompt: 'And then what? Look at the bottom row once savings run low.',
          choices: [
            {
              text: 'You accept a worse job in a hurry just to stop the savings drain',
              valence: '-',
              correct: true,
              aha: 'Urgency strips away your bargaining power—trading one bad Tuesday for a worse year.'
            },
            {
              text: 'The pause turns into a calm sabbatical with zero financial pressure',
              valence: '+',
              correct: false,
              nudge: 'Six weeks of rent buys breathing room for a month, not a stress-free sabbatical.'
            },
            {
              text: 'You easily negotiate 30% higher pay because you can start immediately',
              valence: '+',
              correct: false,
              nudge: 'Needing a paycheck next month makes it harder—not easier—to walk away from a lowball offer.'
            }
          ]
        }
      ],
      bottomInsight:
        'Row 1 offered instant relief tonight (+). Row 3 reveals taking a worse job in a hurry (-). Judge the move by Row 3 first.',
      moves: [
        {
          id: 'a',
          title: 'Send the email tonight while the frustration is fresh so you feel respected right away',
          sub: 'Follow the immediate emotional win.',
          correct: false,
          feedback: 'You trade one afternoon of relief for months of financial pressure.'
        },
        {
          id: 'b',
          title: 'Save the draft, build a three-month cushion, and interview quietly before giving notice',
          sub: 'Protects your Row 3 leverage so you leave on your own terms.',
          correct: true
        },
        {
          id: 'c',
          title: 'Give two weeks of notice tomorrow without another offer—trusting momentum to sort it out',
          sub: 'Slightly calmer exit, same six-week runway.',
          correct: false,
          feedback: 'Two extra weeks of pay still leaves you negotiating under a tight savings clock.'
        }
      ],
      takeaway:
        'Before any move you cannot easily undo, ask "and then what?" three times—and read the bottom row first.'
    },
    {
      id: 'so-side-effects',
      module: 'second-order',
      step: 2,
      title: 'Watch the Side Effects',
      scenario: 'The Fast-Ticket Bonus',
      domain: 'Work',
      hook: 'Paying support bonuses purely for closing tickets fast.',
      icon: 'waves',
      story:
        'Customer support queues are backed up. A manager proposes a monthly cash bonus for whichever agents close tickets the fastest.',
      decision: 'Pay support bonuses strictly for fastest ticket close times',
      rows: [
        {
          label: 'Row 1 · 1st Order (This week)',
          prompt: 'What shows up on the team dashboard in week one?',
          choices: [
            {
              text: 'Agents ignore the new bonus and keep working at their exact old pace',
              valence: '-',
              correct: false,
              nudge: 'People almost always respond quickly when real money is tied to a visible number.'
            },
            {
              text: 'Every complex customer bug gets diagnosed twice as thoroughly',
              valence: '+',
              correct: false,
              nudge: 'Paying only for speed pushes people toward shorter replies, not deeper digging.'
            },
            {
              text: 'Average ticket close time drops sharply right away',
              valence: '+',
              correct: true,
              aha: 'The dashboard turns green overnight. First-order thinking declares victory here and moves on.'
            }
          ]
        },
        {
          label: 'Row 2 · 2nd Order (Next month)',
          prompt: 'And then what? What is the easiest way to win that bonus?',
          choices: [
            {
              text: 'Agents give rushed replies and mark half-solved tickets closed to stay fast',
              valence: '-',
              correct: true,
              aha: 'Just like the Cobra Effect in Delhi: when you pay for one metric, people take the easiest shortcut to hit it.'
            },
            {
              text: 'Only the most thorough troubleshooters win while quality stays untouched',
              valence: '+',
              correct: false,
              nudge: 'Thorough fixes take longer—so a pure speed rule actually penalizes your most careful agents.'
            },
            {
              text: 'Customers stop writing in because replies are so brief',
              valence: '+',
              correct: false,
              nudge: 'A brief reply that misses the real fix makes customers write back louder, not quieter.'
            }
          ]
        },
        {
          label: 'Row 3 · 3rd Order (Next quarter)',
          prompt: 'And then what? What lands on the business next quarter?',
          choices: [
            {
              text: 'Support headcount costs fall permanently with happier customers',
              valence: '+',
              correct: false,
              nudge: 'Unresolved problems boomerang straight back into the queue—costing more staff hours, not fewer.'
            },
            {
              text: 'Frustrated customers reopen tickets, flood the queue, and cancel',
              valence: '-',
              correct: true,
              aha: 'You can never do just one thing. The quick speed fix creates a bigger mess than the original backlog.'
            },
            {
              text: 'The queue settles back to normal once everyone adapts to the new pace',
              valence: '+',
              correct: false,
              nudge: 'As long as the bonus rewards closing speed alone, rushed closures keep feeding reopenings.'
            }
          ]
        }
      ],
      bottomInsight:
        'Row 1 showed faster close times (+). Row 3 reveals reopened tickets and customer churn (-). Always ask how a reward can be gamed.',
      moves: [
        {
          id: 'a',
          title: 'Raise the speed bonus and add a daily leaderboard so everyone moves even faster',
          sub: 'Double down on the metric that moved week one.',
          correct: false,
          feedback: 'Stronger pay for speed just produces even faster, emptier closures.'
        },
        {
          id: 'b',
          title: 'Reward tickets that stay solved with zero reopenings for 14 days—and fix the top recurring bug',
          sub: 'Aligns the reward with real resolution so shortcuts stop working.',
          correct: true
        },
        {
          id: 'c',
          title: 'Keep the speed bonus, but email agents a reminder to still be thorough',
          sub: 'Hope reminders outweigh the paycheck incentive.',
          correct: false,
          feedback: 'When a memo says "be thorough" but the bonus pays for speed, the bonus wins every time.'
        }
      ],
      takeaway:
        'You can never do just one thing. Before rewarding a number, ask what the easiest shortcut to hit it is—that is what people will do.'
    },
    {
      id: 'so-ten-ten-ten',
      module: 'second-order',
      step: 3,
      title: '10 Minutes, 10 Months, 10 Years',
      scenario: 'The Wedding vs. The Deadline',
      domain: 'Personal',
      hook: 'Weight the 10-year answer over tonight’s stress.',
      icon: 'horizon',
      story:
        "A major client deadline lands the exact same week as your close friend's wedding. Staying at your desk feels like the sensible call tonight.",
      decision: "Skip your close friend's wedding to stay home for the work deadline",
      tool: 'dial',
      horizons: [
        {
          id: '10m',
          label: '10 Minutes',
          valence: '+',
          valenceText: '+ Feels calm now',
          text: 'Staying home feels sensible and calm right now—no flight, no suitcase, extra hours at your laptop.'
        },
        {
          id: '10mo',
          label: '10 Months',
          valence: '-',
          valenceText: '- Quiet regret',
          text: 'Nobody at work remembers that deadline. Your close friend still remembers the empty seat.'
        },
        {
          id: '10y',
          label: '10 Years',
          valence: '-',
          valenceText: '- Lasting gap',
          text: 'The wedding photos are still on the wall—and missing that weekend is one choice you can never redo.'
        }
      ],
      rows: [
        {
          label: 'Row 1 · 1st Order (This week)',
          prompt: 'What happens straight away if you stay at your desk?',
          choices: [
            {
              text: 'Your friend immediately tells you to prioritize the slide deck instead',
              valence: '+',
              correct: false,
              nudge: 'Close friends rarely want you to skip their wedding for a routine client deck.'
            },
            {
              text: 'Zero travel hassle and extra quiet hours to polish the deliverable',
              valence: '+',
              correct: true,
              aha: 'In the next ten minutes, skipping looks calm and responsible. That short-term comfort is loud.'
            },
            {
              text: 'Your manager grants you an instant promotion for missing the wedding',
              valence: '+',
              correct: false,
              nudge: 'Working one extra weekend rarely changes a career trajectory by itself.'
            }
          ]
        },
        {
          label: 'Row 2 · 2nd Order (10 months later)',
          prompt: 'And then what? Fast-forward ten months.',
          choices: [
            {
              text: 'The team still celebrates your late-night weekend push every quarter',
              valence: '+',
              correct: false,
              nudge: 'Work emergencies fade fast once the next quarter’s goals arrive.'
            },
            {
              text: 'A quick dinner next month completely replaces being there on the day',
              valence: '+',
              correct: false,
              nudge: 'A catch-up dinner is nice, but it never puts you in the shared memory of the wedding.'
            },
            {
              text: 'The project is forgotten at work while the friendship feels noticeably cooler',
              valence: '-',
              correct: true,
              aha: 'Suzy Welch’s 10-10-10 test cuts straight through short-term work panic.'
            }
          ]
        },
        {
          label: 'Row 3 · 3rd Order (10 years later)',
          prompt: 'And then what? Look at the 10-year row.',
          choices: [
            {
              text: 'You miss a once-in-a-lifetime memory while the work week blurs into noise',
              valence: '-',
              correct: true,
              aha: 'Like "bad now, good later" choices, short-term hassle today is often the price of what matters in ten years.'
            },
            {
              text: 'Skipping that single weekend puts your career permanently years ahead',
              valence: '+',
              correct: false,
              nudge: 'Careers compound from years of steady craft, not from sacrificing milestone weekends.'
            },
            {
              text: 'Ten years out, both choices feel pretty much the same',
              valence: '+',
              correct: false,
              nudge: 'Wedding photos stay on the wall for decades; Tuesday deadlines vanish.'
            }
          ]
        }
      ],
      bottomInsight:
        'Row 1 feels calm for 10 minutes (+). Row 3 reveals a 10-year regret (-). Give the 10-year answer the most weight.',
      moves: [
        {
          id: 'a',
          title: 'Skip the wedding to keep this week calm and promise a long catch-up dinner next month',
          sub: 'Optimize for the 10-minute feeling.',
          correct: false,
          feedback: 'Ten minutes of calm costs a milestone you can never reschedule.'
        },
        {
          id: 'b',
          title: 'Front-load the work, hand off the final polish, and get on the plane to the wedding',
          sub: 'Accepts short-term scheduling friction for the 10-year payoff.',
          correct: true
        },
        {
          id: 'c',
          title: 'Fly in for two hours of the reception while answering client Slack from the table',
          sub: 'Try to split attention and stay half at work.',
          correct: false,
          feedback: 'Being glued to your phone at the table adds travel exhaustion without actually showing up.'
        }
      ],
      takeaway:
        'For any hard choice, check 10 minutes, 10 months, and 10 years—then give the 10-year answer the most weight.'
    },
    {
      id: 'so-anna-raise',
      module: 'second-order',
      step: 4,
      title: "Worked Case: Anna's +20% Raise",
      scenario: 'Manager Title vs. Hourly Rate & Craft',
      domain: 'Work',
      hook: 'Look one step past the promotion everyone applauds.',
      icon: 'scale',
      story:
        'Anna is a strong designer offered a promotion to design manager with a 20% pay raise. Everyone around her congratulates her and tells her to take it.',
      decision: 'Accept the manager promotion for +20% pay',
      rows: [
        {
          label: 'Row 1 · 1st Order (Month 1)',
          prompt: 'What does everyone celebrate right away?',
          choices: [
            {
              text: 'Bigger title, warm congratulations, and +20% higher salary on paper',
              valence: '+',
              correct: true,
              aha: 'Howard Marks’s second-level rule: when everyone agrees it is great, ask what they have not noticed yet.'
            },
            {
              text: 'More uninterrupted blocks of time for hands-on design work',
              valence: '+',
              correct: false,
              nudge: 'Management swaps maker hours for reviews, hiring, and coordination meetings.'
            },
            {
              text: 'The exact same 40-hour week—just with a bigger paycheck',
              valence: '+',
              correct: false,
              nudge: 'New manager roles almost always expand calendar hours alongside the raise.'
            }
          ]
        },
        {
          label: 'Row 2 · 2nd Order (Month 6)',
          prompt: 'And then what? Look at Anna’s actual calendar and pay stub.',
          choices: [
            {
              text: 'The extra pay buys back ten hours of free time every week',
              valence: '+',
              correct: false,
              nudge: 'After tax, the net raise shrinks while the meeting calendar expands.'
            },
            {
              text: '+10 extra hours/week in meetings (+25% hours) drops real hourly pay by 4% after tax',
              valence: '-',
              correct: true,
              aha: 'Running the real math flips the headline: +20% pay for +25% hours means earning less per hour.'
            },
            {
              text: 'Once the team settles in, management meetings drop to two hours a week',
              valence: '+',
              correct: false,
              nudge: 'Managing a growing team creates steady 1-on-1s, roadmap syncs, and reviews every week.'
            }
          ]
        },
        {
          label: 'Row 3 · 3rd Order (Year 2)',
          prompt: 'And then what? Look two years ahead at Anna’s craft.',
          choices: [
            {
              text: 'Her hands-on design portfolio gets sharper just from reviewing others',
              valence: '+',
              correct: false,
              nudge: 'Critiquing slides and schedules does not keep your own hands-on tools sharp.'
            },
            {
              text: 'Stepping back down to senior designer later is effortless with zero pay cut',
              valence: '+',
              correct: false,
              nudge: 'Returning to an individual role after two years out of the tools is much harder than it looks.'
            },
            {
              text: 'Hands-on design skills go rusty, narrowing her options if she wants craft work back',
              valence: '-',
              correct: true,
              aha: 'Two years away from the craft quietly reshapes which doors stay open later.'
            }
          ]
        }
      ],
      bottomInsight:
        'Row 1 says "+20% promotion" (+). Row 3 reveals -4% real hourly pay and rusty craft (-). Second-order thinking opens a third option.',
      moves: [
        {
          id: 'a',
          title: 'Take the manager role anyway so nobody questions her ambition',
          sub: 'Follow the crowd’s first-level script.',
          correct: false,
          feedback: 'Impressing the room in month one leads to lower hourly pay and work she enjoys less.'
        },
        {
          id: 'b',
          title: 'Turn it down flatly and stay at her exact current salary',
          sub: 'Treat it as a rigid yes-or-no choice.',
          correct: false,
          feedback: 'You do not have to choose only between the two doors handed to you.'
        },
        {
          id: 'c',
          title: 'Negotiate a senior hands-on design role with part of the raise—keeping her craft and raising real hourly pay',
          sub: 'What Anna actually did—and got approved.',
          correct: true
        }
      ],
      takeaway:
        'When everyone agrees on a move, run the Row 2 math. Often the best answer is a third option nobody put on the table.'
    },
    {
      id: 'so-tom-sale',
      module: 'second-order',
      step: 5,
      title: "Worked Case: Tom's 40% Sale",
      scenario: 'The Price Trap & Playing the Long Game',
      domain: 'Work',
      hook: 'Trace how regulars and rivals react to a steep discount.',
      icon: 'shield',
      story:
        "Winter is slow at Tom's neighborhood café. He is tempted to run a 40%-off week to pack the tables and lift cash fast.",
      decision: 'Run a 40%-off week at the café to fill slow winter tables',
      tool: 'gates',
      gates: [
        { id: 'big', label: 'Big impact', reason: 'Sets customer price expectations for the entire season.' },
        { id: 'undo', label: 'Hard to undo', reason: 'Once regulars anchor on 40% off, full price feels overpriced.' },
        { id: 'react', label: 'Others will react', reason: 'The rival café across the street can slash prices right back.' }
      ],
      rows: [
        {
          label: 'Row 1 · 1st Order (Sale week)',
          prompt: 'What happens during the 40%-off week?',
          choices: [
            {
              text: 'A lively queue out the door and a quick jump in daily sales',
              valence: '+',
              correct: true,
              aha: 'A crowded room feels like victory on Friday—until Monday full-price traffic arrives.'
            },
            {
              text: 'Deal hunters fall in love and promise to pay full price every morning',
              valence: '+',
              correct: false,
              nudge: 'Steep discounts attract shoppers hunting bargains, not full-price habits.'
            },
            {
              text: 'The café across the street stays completely unaffected and leaves prices alone',
              valence: '+',
              correct: false,
              nudge: 'A rival watching your queue wrap around the block rarely sits still.'
            }
          ]
        },
        {
          label: 'Row 2 · 2nd Order (Next month)',
          prompt: 'And then what? How do regulars and the rival café respond?',
          choices: [
            {
              text: 'Regulars pay full price again while half the bargain hunters become regulars',
              valence: '+',
              correct: false,
              nudge: 'Once regulars see 40% off, waiting for the next deal feels smart—and deal hunters move on.'
            },
            {
              text: 'Higher coffee volume lowers bean costs enough to cover the 40% cut',
              valence: '+',
              correct: false,
              nudge: 'Selling cups below healthy margin just multiplies work without building profit.'
            },
            {
              text: 'Regulars wait for the next sale, deal hunters vanish, and the rival cuts prices too',
              valence: '-',
              correct: true,
              aha: 'People react to what you do. Now both cafés earn less on the exact same neighborhood crowd.'
            }
          ]
        },
        {
          label: 'Row 3 · 3rd Order (Next year)',
          prompt: 'And then what? Look at the café a year later.',
          choices: [
            {
              text: 'A loyal neighborhood moat that nearby cafés cannot match',
              valence: '+',
              correct: false,
              nudge: 'Anyone can copy a price slash in ten minutes—deep discounts never build a moat.'
            },
            {
              text: 'Thinner margins, weaker full-price traffic, and constant pressure to discount again',
              valence: '-',
              correct: true,
              aha: 'Compare with Bezos’s 1997 long game: accept a quieter first week when every ripple builds real loyalty.'
            },
            {
              text: 'Prices bounce straight back to normal with zero memory of the sale',
              valence: '+',
              correct: false,
              nudge: 'Customers remember the lowest price they saw far longer than owners expect.'
            }
          ]
        }
      ],
      bottomInsight:
        'Row 1 showed a busy queue (+). Row 3 reveals trapped margins and rival price cuts (-). Pick a move whose slow ripples compound.',
      moves: [
        {
          id: 'a',
          title: 'Run the 40%-off week anyway and hope the café across the street stays quiet',
          sub: 'Chase the immediate winter queue.',
          correct: false,
          feedback: 'Hoping competitors will not react ignores Row 2.'
        },
        {
          id: 'b',
          title: 'Launch a buy-9-get-1 loyalty card—slower first week, but every ripple builds full-price regulars',
          sub: 'What Tom chose: every 2nd- and 3rd-order effect points the right way.',
          correct: true
        },
        {
          id: 'c',
          title: 'Run a 20%-off flash coupon every Friday—hoping regulars still pay full price Monday to Thursday',
          sub: 'Smaller discount, repeating every week.',
          correct: false,
          feedback: 'Predictable Friday coupons just train regulars to hold off until Friday—and invite the rival to copy it.'
        }
      ],
      takeaway:
        'Save second-order thinking for choices that are big, hard to undo, or trigger reactions—then build slow moves rivals cannot copy.'
    }
  ];

  // =========================================================================
  // Module 2B Curriculum — Second-Order Part 2: Mastery (5 Iconic Stones)
  // =========================================================================

  const SO2_SESSIONS = [
    {
      id: 'so2-haifa-daycare',
      module: 'second-order-part-2',
      step: 1,
      title: 'Price Signals Crowd Out Goodwill',
      scenario: 'The Haifa Daycare Late-Pickup Fine',
      domain: 'Work',
      hook: 'Charging a small fine for late parents doubled lateness—and removing it never brought goodwill back.',
      icon: 'target',
      story:
        'In a famous study of ten daycares in Haifa, teachers stayed late waiting for tardy parents. Six centers added a small 10-shekel fine for being more than ten minutes late—expecting lateness to vanish.',
      decision: 'Add a small 10-shekel fine whenever parents arrive late for pickup',
      tool: 'incentive',
      incentiveLenses: [
        {
          id: 'norm',
          tag: 'Lens 1 · Norm Shift',
          title: 'Moral duty → Price tag',
          note: 'Before the fine, parents felt guilty keeping teachers late. The 10-shekel fee turned guilt into a cheap babysitting service.'
        },
        {
          id: 'loophole',
          tag: 'Lens 2 · Cheapest Shortcut',
          title: 'Buy guilt-free overtime',
          note: 'Busy parents happily paid 10 shekels to stay at work twenty extra minutes without apologizing.'
        },
        {
          id: 'crowdout',
          tag: 'Lens 3 · Asymmetric Undo',
          title: 'Can you put the genie back?',
          note: 'When the daycares removed the fine twelve weeks later, lateness stayed almost double—once a social norm breaks, it rarely snaps back.'
        },
        {
          id: 'design',
          tag: 'Lens 4 · Better Lever',
          title: 'Protect the social contract',
          note: 'Clear pickup handoff conversations, backup contacts, or a serious membership boundary keep goodwill intact without pricing it.'
        }
      ],
      rows: [
        {
          label: 'Row 1 · 1st Order (Week 1)',
          prompt: 'What looks appealing when the daycare first announces the small fine?',
          choices: [
            {
              text: 'A clear written fee looks fair, businesslike, and easy to enforce at the front desk',
              valence: '+',
              correct: true,
              aha: 'First-order economics assumes adding a price always lowers demand—ignoring what social norm it replaces.'
            },
            {
              text: 'Every parent starts arriving fifteen minutes early the very next afternoon',
              valence: '+',
              correct: false,
              nudge: 'A small fee actually removed the guilt that kept most parents rushing to arrive on time.'
            },
            {
              text: 'Parents immediately pull their children out of the daycare in protest',
              valence: '-',
              correct: false,
              nudge: 'The fine was small—parents did not leave; they quietly recalculated that paying for overtime was a bargain.'
            }
          ]
        },
        {
          label: 'Row 2 · 2nd Order (Month 1)',
          prompt: 'And then what? How do parents reframe lateness once it has a small price?',
          choices: [
            {
              text: 'Lateness drops to zero because nobody likes paying extra fees',
              valence: '+',
              correct: false,
              nudge: 'In the actual Haifa study (Gneezy & Rustichini, 2000), late pickups did the exact opposite—they nearly doubled!'
            },
            {
              text: 'Parents treat the fine as cheap overtime babysitting—late pickups nearly double',
              valence: '-',
              correct: true,
              aha: 'A small fine crowded out an internal moral duty ("do not burden teachers") and replaced it with a market transaction.'
            },
            {
              text: 'Only the parents who were already punctual change their schedule',
              valence: '-',
              correct: false,
              nudge: 'Previously punctual parents were the exact ones who felt freed from guilt once lateness had a modest price.'
            }
          ]
        },
        {
          label: 'Row 3 · 3rd Order (After removing the fine)',
          prompt: 'And then what? Twelve weeks later, the daycare cancels the fine. What happens?',
          choices: [
            {
              text: 'The old guilt instantly returns and lateness drops straight back to baseline',
              valence: '+',
              correct: false,
              nudge: 'Some second-order shifts are irreversible—once people learn a norm is just a price, removing the price does not restore the norm.'
            },
            {
              text: 'Teachers receive higher salaries funded by the extra fees',
              valence: '+',
              correct: false,
              nudge: 'The fine was canceled because lateness got worse, leaving teachers exhausted and frustrated.'
            },
            {
              text: 'Lateness stays permanently higher—the goodwill norm never comes back',
              valence: '-',
              correct: true,
              aha: 'The deepest second-order lesson: you can break a social norm in a week and fail to rebuild it in a year.'
            }
          ]
        }
      ],
      bottomInsight:
        'Row 1 looked like a neat deterrent (+). Row 3 reveals a broken moral norm that stayed broken even after canceling the fine (-).',
      moves: [
        {
          id: 'a',
          title: 'Keep the fine and quietly nudge it from 10 shekels to 15 shekels next month',
          sub: 'Stay inside the transactional frame.',
          correct: false,
          feedback: 'A slightly higher small fee still frames teachers’ time as cheap on-demand overtime.'
        },
        {
          id: 'b',
          title: 'Never price a moral norm lightly—hold direct pickup conversations, require a backup contact, and set a clear membership rule for repeat breaches',
          sub: 'Preserves goodwill while addressing genuine repeat lateness directly.',
          correct: true
        },
        {
          id: 'c',
          title: 'Remove the fine and send an angry mass email reminding parents to feel guilty again',
          sub: 'Try to lecture back a broken norm.',
          correct: false,
          feedback: 'Guilt cannot be switched back on by memo once a price tag replaced it.'
        }
      ],
      takeaway:
        'Never put a small price tag on goodwill—price signals crowd out social norms, and once broken, goodwill rarely snaps back.'
    },
    {
      id: 'so2-goodhart-wells',
      module: 'second-order-part-2',
      step: 2,
      title: 'When a Measure Becomes a Target',
      scenario: "Goodhart's Law & The 8-Account Quota",
      domain: 'Work',
      hook: 'Tying pay to "eight products per household" turned a helpful benchmark into millions of fake accounts.',
      icon: 'scale',
      story:
        'Leadership notices that loyal banking customers happen to hold around eight accounts. So they roll out a daily quota rewarding branch staff purely for opening eight products per customer.',
      decision: 'Tie branch bonuses and job security strictly to hitting 8 accounts per customer',
      tool: 'goodhart',
      goodhartDesigns: [
        {
          id: 'raw',
          cond: 'Unguarded Target',
          action: 'Raw Accounts Opened',
          note: 'Goodhart’s Law in full force: under intense daily quota pressure, staff split tiny balances or open unwanted accounts just to hit the number.'
        },
        {
          id: 'paired',
          cond: 'Counter-Metric Pair',
          action: 'Active 90-Day Usage + Opt-In',
          note: 'Strong! Pairing growth with verified 90-day active use and customer consent makes phantom accounts worthless to game.'
        },
        {
          id: 'audit',
          cond: 'Long-Term Guardrail',
          action: 'Retention + Zero Complaint Floor',
          note: 'Best defense: claw back bonuses on closed/unused accounts and track customer trust alongside revenue.'
        }
      ],
      rows: [
        {
          label: 'Row 1 · 1st Order (Quarter 1)',
          prompt: 'What appears on executive dashboards right after the 8-account quota launches?',
          choices: [
            {
              text: 'Cross-sell numbers surge and leadership celebrates record accounts per household',
              valence: '+',
              correct: true,
              aha: 'Charles Goodhart: "When a measure becomes a target, it ceases to be a good measure." Week-one charts always look glorious.'
            },
            {
              text: 'Branches instantly refuse to report any account numbers',
              valence: '-',
              correct: false,
              nudge: 'Teams almost always deliver the exact number leadership ties to bonuses and job security.'
            },
            {
              text: 'Customer satisfaction mysteriously doubles in thirty days',
              valence: '+',
              correct: false,
              nudge: 'Aggressive daily quotas rarely delight customers—even before the scandal breaks.'
            }
          ]
        },
        {
          label: 'Row 2 · 2nd Order (Year 1)',
          prompt: 'And then what? What happens inside branches when honest demand cannot fill daily quotas?',
          choices: [
            {
              text: 'Honest veterans burn out or quit while desperate staff open unwanted accounts to survive',
              valence: '-',
              correct: true,
              aha: 'Second-order selection effect: bad incentives do not just warp behavior—they drive away your most principled people.'
            },
            {
              text: 'Customers gladly invent eight brand-new banking needs to help tellers hit goals',
              valence: '+',
              correct: false,
              nudge: 'Real customer needs do not multiply overnight just because a corporate slogan rhymes.'
            },
            {
              text: 'Managers quietly notice the issue and cancel quotas before any harm occurs',
              valence: '+',
              correct: false,
              nudge: 'When managers are paid on the exact same dashboard, nobody wants to be the first to show red numbers.'
            }
          ]
        },
        {
          label: 'Row 3 · 3rd Order (Year 3)',
          prompt: 'And then what? Look at the third-order consequence once regulators and customers notice.',
          choices: [
            {
              text: 'A minor PR apology clears the air within one news cycle',
              valence: '+',
              correct: false,
              nudge: 'Millions of unauthorized accounts destroyed decades of customer trust.'
            },
            {
              text: 'Billions in fines, regulatory growth caps, executive exits, and lasting brand collapse',
              valence: '-',
              correct: true,
              aha: 'Confusing a correlation ("happy clients have 8 products") with a causal quota turned a healthy metric into a company-wide disaster.'
            },
            {
              text: 'Rival banks copy the exact same quota because revenue looked higher in Year 1',
              valence: '-',
              correct: false,
              nudge: 'The scandal became a textbook warning across every industry on why unguarded targets fail.'
            }
          ]
        }
      ],
      bottomInsight:
        'Row 1 showed surging cross-sell charts (+). Row 3 reveals billion-dollar fines and destroyed trust (-). Never reward a single number without a counter-metric.',
      moves: [
        {
          id: 'a',
          title: 'Keep the 8-account quota, but add a 10-minute annual ethics video telling staff not to cheat',
          sub: 'Pit a compliance video against daily paycheck pressure.',
          correct: false,
          feedback: 'When pay and firing depend on an unguarded quota, a reminder video never beats the incentive.'
        },
        {
          id: 'b',
          title: 'Replace raw account quotas with a paired counter-metric: verified customer opt-in plus active 90-day usage and retention',
          sub: 'Makes gaming impossible because fake accounts earn zero reward.',
          correct: true
        },
        {
          id: 'c',
          title: 'Lower the quota from eight accounts to six accounts per household',
          sub: 'Shrink the number while keeping the exact same unguarded structure.',
          correct: false,
          feedback: 'Any unguarded volume target still rewards pushing unneeded products when real demand slows.'
        }
      ],
      takeaway:
        'When a measure becomes a target, it breaks. Always pair every growth metric with a hard counter-metric that protects real quality.'
    },
    {
      id: 'so2-two-way-door',
      module: 'second-order-part-2',
      step: 3,
      title: 'Reversible vs. Irreversible Doors',
      scenario: 'The Non-Refundable Lease vs. The 30-Day Trial',
      domain: 'Personal',
      hook: 'Convert a locked one-way door into a cheap two-way trial before signing away two years.',
      icon: 'door',
      story:
        'After one sunny holiday weekend in a new coastal city, you find a gorgeous apartment offering a 10% discount if you sign a non-refundable 24-month lease before Monday.',
      decision: 'Sign the non-refundable 24-month lease immediately to lock in the 10% discount',
      tool: 'door',
      doorItems: [
        {
          id: 'd1',
          text: 'Signing a non-refundable 24-month lease in a city you visited once',
          answer: 'T1',
          note: 'Type 1 (One-Way Door)! High break penalty and relocation lock-in—slow down and map 3 rows.'
        },
        {
          id: 'd2',
          text: 'Booking a furnished 30-day sublet in that neighborhood to test real Tuesdays',
          answer: 'T2',
          note: 'Type 2 (Two-Way Door)! Reversible in 30 days—moves fast and buys real ground truth.'
        },
        {
          id: 'd3',
          text: 'Testing a new Friday newsletter format for three weeks with your readers',
          answer: 'T2',
          note: 'Type 2 (Two-Way Door)! Easy to reverse next month—never waste weeks debating a two-way door.'
        },
        {
          id: 'd4',
          text: 'Selling your only home to invest 100% into an illiquid private partnership',
          answer: 'T1',
          note: 'Type 1 (One-Way Door)! Nearly impossible to unwind—requires strict second-order and pre-mortem checks.'
        }
      ],
      rows: [
        {
          label: 'Row 1 · 1st Order (Month 1)',
          prompt: 'What feels great in week one if you grab the 24-month discount?',
          choices: [
            {
              text: 'You feel decisive, save 10% on headline rent, and skip moving twice',
              valence: '+',
              correct: true,
              aha: 'A small upfront discount creates false urgency—nudging you to sprint through a one-way door.'
            },
            {
              text: 'You instantly know how lonely or lively the neighborhood feels in winter',
              valence: '+',
              correct: false,
              nudge: 'One sunny tourist weekend tells you almost nothing about rainy Tuesday mornings.'
            },
            {
              text: 'The landlord automatically offers to waive the break fee whenever you ask',
              valence: '+',
              correct: false,
              nudge: 'Non-refundable contracts exist precisely to lock in that penalty.'
            }
          ]
        },
        {
          label: 'Row 2 · 2nd Order (Month 5)',
          prompt: 'And then what? Winter arrives and the neighborhood feels quiet and far from friends.',
          choices: [
            {
              text: 'Breaking the lease costs four months of rent, turning the 10% discount into a heavy trap',
              valence: '-',
              correct: true,
              aha: 'Option value has a real dollar price: giving up your exit door for a 10% discount is a terrible trade.'
            },
            {
              text: 'Living there automatically creates a tight-knit community without effort',
              valence: '+',
              correct: false,
              nudge: 'When commute friction and isolation hit, a locked lease amplifies stress instead of curing it.'
            },
            {
              text: 'The 10% rent discount easily covers flying home every weekend',
              valence: '+',
              correct: false,
              nudge: 'Frequent flights and extra commuting quickly dwarf a 10% monthly rent savings.'
            }
          ]
        },
        {
          label: 'Row 3 · 3rd Order (Year 2)',
          prompt: 'And then what? Look at how a locked Type 1 door narrows your future choices.',
          choices: [
            {
              text: 'You gain maximum flexibility to jump on surprise career offers anywhere',
              valence: '+',
              correct: false,
              nudge: 'Heavy fixed penalties quietly bias you toward saying no to better opportunities.'
            },
            {
              text: 'Sunk-cost rent lock-in makes you pass on a stronger opportunity in another city',
              valence: '-',
              correct: true,
              aha: 'Irreversible commitments quietly tax every future option you do not yet know will appear.'
            },
            {
              text: 'After two years you forget the friction and never pay any opportunity cost',
              valence: '+',
              correct: false,
              nudge: 'Two years of misplaced energy and skipped opportunities compound just like money.'
            }
          ]
        }
      ],
      bottomInsight:
        'Row 1 saved 10% upfront (+). Row 3 reveals passing on better life options to avoid a lease penalty (-). Turn Type 1 doors into Type 2 trials first.',
      moves: [
        {
          id: 'a',
          title: 'Sign the 24-month lease Monday morning before another renter takes the 10% discount',
          sub: 'Optimize for upfront savings on a one-way door.',
          correct: false,
          feedback: 'A 10% discount is tiny compared to the cost of being locked into the wrong city for two years.'
        },
        {
          id: 'b',
          title: 'Convert the Type 1 door into a Type 2 trial: rent a furnished 30-day sublet, live real Tuesdays there, then sign long-term if it fits',
          sub: 'Pays a small option fee to buy genuine ground truth before locking in.',
          correct: true
        },
        {
          id: 'c',
          title: 'Spend nine months reading neighborhood forums from home without ever visiting again',
          sub: 'Treat research paralysis as safety.',
          correct: false,
          feedback: 'Reading forums never replicates living a real workweek—a 30-day reversible trial answers the question directly.'
        }
      ],
      takeaway:
        'Move fast on two-way doors, slow down on one-way doors—and whenever possible, pay a small trial cost to turn a one-way door into a reversible test.'
    },
    {
      id: 'so2-chesterton-fence',
      module: 'second-order-part-2',
      step: 4,
      title: 'Read the Ripples Before Removing a Rule',
      scenario: "Chesterton's Fence & The Friday Freeze",
      domain: 'Work',
      hook: 'Deleting an "outdated" Friday deploy freeze sped up Monday—and broke billing for 40,000 customers.',
      icon: 'shield',
      story:
        'A fast-moving new engineering lead spots a company rule banning Friday afternoon deployments. Nobody on her squad remembers why it started, so she proposes deleting it immediately to boost shipping velocity.',
      decision: 'Delete the company-wide Friday deploy freeze immediately to ship faster',
      tool: 'stakeholder',
      stakeholders: [
        {
          id: 'squad',
          tag: 'Actor 1 · Product Squad',
          title: 'Ships 2 days sooner',
          note: 'Wins the Row 1 headline—features land Friday at 4 PM instead of waiting until Monday morning.'
        },
        {
          id: 'finance',
          tag: 'Actor 2 · Billing & Finance',
          title: 'Friday night batch run',
          note: 'Hidden reason for the fence! Legacy invoice batch jobs run Friday at 11 PM and depend on a stable database schema.'
        },
        {
          id: 'oncall',
          tag: 'Actor 3 · On-Call Engineers',
          title: 'Weekend wake-up pages',
          note: 'When a Friday release collides with billing, a skeleton weekend crew burns 14 hours doing emergency rollbacks.'
        },
        {
          id: 'customers',
          tag: 'Actor 4 · 40,000 Customers',
          title: 'Double-charged invoices',
          note: 'Row 3 fallout: billing errors flood support Monday morning and erode hard-won enterprise trust.'
        }
      ],
      rows: [
        {
          label: 'Row 1 · 1st Order (Week 1)',
          prompt: 'What happens the first week you delete the "slow" Friday freeze?',
          choices: [
            {
              text: 'Teams ship two days sooner and celebrate cutting pointless bureaucracy',
              valence: '+',
              correct: true,
              aha: 'Deleting an old rule always feels sleek on Day 1—which is why Chesterton warned: never tear down a fence until you know why it was built.'
            },
            {
              text: 'Every legacy billing script rewrites itself safely overnight',
              valence: '+',
              correct: false,
              nudge: 'Removing a rule never fixes the hidden dependency the rule was quietly shielding.'
            },
            {
              text: 'Engineers immediately refuse to deploy anything on Fridays anyway',
              valence: '-',
              correct: false,
              nudge: 'Under sprint deadlines, teams eagerly push Friday afternoon releases the moment the guardrail lifts.'
            }
          ]
        },
        {
          label: 'Row 2 · 2nd Order (Month 1)',
          prompt: 'And then what? How do other systems and teams react when Friday deploys collide with night batch jobs?',
          choices: [
            {
              text: 'Finance quietly adjusts its billing schedule without telling anyone',
              valence: '+',
              correct: false,
              nudge: 'Finance only discovers the schema change after corrupted invoices fire at midnight.'
            },
            {
              text: 'Friday releases break weekend billing batches, waking on-call engineers and corrupting invoices',
              valence: '-',
              correct: true,
              aha: 'Second-order stakeholders rarely sit in your sprint standup—their pain arrives two hops downstream.'
            },
            {
              text: 'Velocity doubles permanently because teams learn to code faster on weekends',
              valence: '+',
              correct: false,
              nudge: 'Weekend firefighting destroys Monday productivity and burns out your best engineers.'
            }
          ]
        },
        {
          label: 'Row 3 · 3rd Order (Quarter 2)',
          prompt: 'And then what? Look at total team speed and trust three months later.',
          choices: [
            {
              text: 'Emergency rollbacks and a stricter new approval board make shipping slower than before',
              valence: '-',
              correct: true,
              aha: 'Tearing down a fence blindly often triggers an over-reaction that leaves you with a heavier wall than the one you removed.'
            },
            {
              text: 'Customers admire your startup speed even after receiving duplicate bills',
              valence: '+',
              correct: false,
              nudge: 'Customers care far more about accurate billing than getting a minor UI tweak 48 hours earlier.'
            },
            {
              text: 'On-call engineers volunteer for extra weekend shifts out of excitement',
              valence: '+',
              correct: false,
              nudge: 'Preventable weekend pages are one of the fastest drivers of senior engineer attrition.'
            }
          ]
        }
      ],
      bottomInsight:
        'Row 1 looked like faster shipping (+). Row 3 reveals weekend outages, corrupted bills, and a stricter new freeze (-). Always trace who depends on the fence.',
      moves: [
        {
          id: 'a',
          title: 'Delete the freeze across all services today and tell teams to "be extra careful on Fridays"',
          sub: 'Replace a structural guardrail with a hope.',
          correct: false,
          feedback: '"Be careful" does not alert squads to hidden Friday night billing batch dependencies.'
        },
        {
          id: 'b',
          title: 'Keep the freeze forever on every service—even static marketing pages—just to be safe',
          sub: 'Never question any inherited fence.',
          correct: false,
          feedback: 'Chesterton’s Fence does not mean never remove a rule—it means understand its reason first, then narrow or replace it safely.'
        },
        {
          id: 'c',
          title: 'Ask why the fence exists first, keep the freeze on billing-coupled services, and lift it only for isolated services with automated rollbacks',
          sub: 'Respects the real risk while unlocking safe velocity everywhere else.',
          correct: true
        }
      ],
      takeaway:
        'Before tearing down a slow rule, map every stakeholder who depends on it. Understand why the fence stands—then upgrade it cleanly instead of swinging a sledgehammer.'
    },
    {
      id: 'so2-premortem-compound',
      module: 'second-order-part-2',
      step: 5,
      title: 'Run a Pre-Mortem & Check Compounding',
      scenario: "Gary Klein's Pre-Mortem & The 2% Weekly Drift",
      domain: 'Personal',
      hook: 'Imagine it is a year from now and your plan failed—then fix the tiny weekly leak before it compounds.',
      icon: 'pulse',
      story:
        'Your calendar is already full, yet two exciting recurring commitments land in your inbox—each asking for "just two hours a week." Saying yes feels generous and totally manageable tonight.',
      decision: 'Say yes to both recurring commitments without cutting anything else from your week',
      tool: 'compound',
      rows: [
        {
          label: 'Row 1 · 1st Order (Month 1)',
          prompt: 'How does saying yes to two small recurring favors feel in the first few weeks?',
          choices: [
            {
              text: 'Generous, energizing, and completely manageable by trimming a tiny bit of sleep and downtime',
              valence: '+',
              correct: true,
              aha: 'In Week 1, a 2% weekly energy leak looks invisible—optimism whispers that you will simply "stay organized."'
            },
            {
              text: 'You collapse from total burnout on Day 2',
              valence: '-',
              correct: false,
              nudge: 'If leaks hurt immediately on Day 2, nobody would fall for them—the danger is precisely how fine Week 1 feels.'
            },
            {
              text: 'Saying yes automatically clears four other hours from your calendar',
              valence: '+',
              correct: false,
              nudge: 'Time is a fixed 168-hour container—every new recurring yes silently steals from something else.'
            }
          ]
        },
        {
          label: 'Row 2 · 2nd Order (Month 6)',
          prompt: 'And then what? Fast-forward six months of tiny weekly leaks compounding.',
          choices: [
            {
              text: 'Recovery buffer vanishes, sleep slips 45 minutes a night, and deep work fragments into reactive scraps',
              valence: '-',
              correct: true,
              aha: 'Compounding works in reverse too: losing just 2% of your sharpness each week drops you to 0.35× capacity over a year.'
            },
            {
              text: 'Your body adapts to permanently needing two fewer hours of sleep with zero quality loss',
              valence: '+',
              correct: false,
              nudge: 'Cumulative sleep debt quietly degrades judgment even while you convince yourself you feel fine.'
            },
            {
              text: 'Every extra commitment starts running itself in ten minutes a week',
              valence: '+',
              correct: false,
              nudge: 'Recurring commitments tend to expand in coordination overhead, not shrink.'
            }
          ]
        },
        {
          label: 'Row 3 · 3rd Order (Month 12 Pre-Mortem)',
          prompt: 'Run Gary Klein’s Pre-Mortem: it is 12 months later and your flagship goal failed. Why?',
          choices: [
            {
              text: 'You simply lacked enough raw ambition at the start of the year',
              valence: '-',
              correct: false,
              nudge: 'Ambition was never missing—unbounded recurring yeses silently starved the work that mattered most.'
            },
            {
              text: 'A stack of "tiny" yeses crowded out your flagship project, forcing a messy burnout reset',
              valence: '-',
              correct: true,
              aha: 'Gary Klein’s Pre-Mortem works because assuming failure already happened breaks optimism bias and exposes the real leak early.'
            },
            {
              text: 'Every single commitment finished ahead of schedule with energy to spare',
              valence: '+',
              correct: false,
              nudge: 'Hoping everything fits without a tradeoff is classic first-order optimism.'
            }
          ]
        }
      ],
      bottomInsight:
        'Row 1 felt generous and easy (+). Row 3 reveals a 12-month pre-mortem failure caused by tiny compounding leaks (-). Set a pre-committed tripwire now.',
      moves: [
        {
          id: 'a',
          title: 'Say yes to both and vow to "be more disciplined" with evenings and weekends',
          sub: 'Bet on willpower against 52 weeks of compounding drain.',
          correct: false,
          feedback: 'Adding commitments while cutting recovery creates a negative compounding curve.'
        },
        {
          id: 'b',
          title: 'Run a 5-minute pre-mortem, enforce a one-in-one-out rule on recurring hours, and set a calendar tripwire before saying yes',
          sub: 'Protects compounding focus and names your stop-loss upfront.',
          correct: true
        },
        {
          id: 'c',
          title: 'Say no to every single collaboration for the entire year so nothing can ever interrupt you',
          sub: 'Eliminate all upside to avoid risk.',
          correct: false,
          feedback: 'The goal is not isolation—it is trading intentionally and setting clear tripwires before commitments compound.'
        }
      ],
      takeaway:
        'Before committing, imagine it is a year later and the plan failed. Name the tiny weekly leak that would kill it, and set a tripwire before it compounds.'
    }
  ];

  // =========================================================================
  // Module 3 Curriculum — Systems Thinking (5 Crisp Single-Story PDF Stones)
  // =========================================================================

  const SYS_SESSIONS = [
    {
      id: 'sys-tom-pay-rise',
      module: 'systems-thinking',
      step: 1,
      title: 'Look Below the Event',
      scenario: "Tom's $600 Pay Rise That Vanished",
      domain: 'Personal',
      hook: 'Why a $600/month raise still left Tom with $0 saved a year later.',
      icon: 'loop',
      story:
        'Tom earned $3,000 a month and saved $0. After getting a raise to $3,600, he expected to save $600 every month—yet twelve months later his savings are still $0.',
      systemLabel: 'All income lands in one checking account and gets spent as it arrives',
      layers: [
        {
          label: 'Layer 1 · Surface Event',
          prompt: 'First, name the repeating pattern showing up above the surface.',
          choices: [
            {
              text: 'Tom simply had one unlucky month with an unexpected car repair',
              tag: 'Surface event',
              correct: false,
              nudge: 'An unlucky repair explains one month—not twelve consecutive months ending at $0.'
            },
            {
              text: 'Every single month—even after a $600 raise—his balance drops right back to $0',
              tag: 'Repeating pattern',
              correct: true,
              aha: 'When the same problem happens twice (or twelve times), stop treating it as a one-off event. Look right before it.'
            },
            {
              text: 'His employer accidentally forgot to pay the $600 raise',
              tag: 'Surface event',
              correct: false,
              nudge: 'The $3,600 arrived every payday—the puzzle is where it went afterward.'
            }
          ]
        },
        {
          label: 'Layer 2 · Hidden Loop / Structure',
          prompt: 'Dive below the waterline. What structure keeps pulling Tom back to $0?',
          choices: [
            {
              text: 'Tom has weak character and needs to feel guiltier whenever he buys dinner',
              tag: 'Willpower trap',
              correct: false,
              nudge: 'Blaming willpower misses the thermostat pulling him back to $0 every month.'
            },
            {
              text: 'A balancing loop: seeing a fuller checking account quietly raises daily spending until the balance hits $0 again',
              tag: 'Balancing loop',
              correct: true,
              aha: 'Like a thermostat holding a room at 20°C, a balancing loop pulls his account back to $0 until the setup itself changes.'
            },
            {
              text: 'Saving $600 a month is mathematically impossible on $3,600',
              tag: 'False limit',
              correct: false,
              nudge: 'Tom already lived comfortably on $3,000 a month before the raise.'
            }
          ]
        },
        {
          label: 'Layer 3 · Leverage Point',
          prompt: 'Hit the bottom of the iceberg. Where can one small push work every month on its own?',
          choices: [
            {
              text: 'Set up one automatic $600 transfer to a separate savings account on payday morning before he sees it',
              tag: 'One-time leverage',
              correct: true,
              aha: 'A true leverage point: one 5-minute setup changes the system’s flow every month without daily willpower.'
            },
            {
              text: 'Ask for another $600 raise so there is finally enough left over at month end',
              tag: 'Amounts push',
              correct: false,
              nudge: 'Without changing the structure, the exact same spending loop will absorb the next raise too.'
            },
            {
              text: 'Check his bank balance ten times a day and promise to resist treats',
              tag: 'Daily effort',
              correct: false,
              nudge: 'Daily willpower gets exhausted by Tuesday; changing the default flow works while you sleep.'
            }
          ]
        }
      ],
      leverageInsight:
        'Event: $0 saved. Structure: one shared account feeds a spending thermostat. Leverage: move $600 automatically on payday before Tom can spend it.',
      moves: [
        {
          id: 'a',
          title: 'Build a color-coded spreadsheet and try harder to track every coffee by hand',
          sub: 'Rely on daily willpower inside the same account setup.',
          correct: false,
          feedback: 'When the surrounding setup stays identical, the old spending level quietly returns.'
        },
        {
          id: 'b',
          title: 'Set up one automatic $600 transfer on payday morning into a separate savings account',
          sub: 'What Tom did—changing the flow once so it runs on autopilot.',
          correct: true
        },
        {
          id: 'c',
          title: 'Wait for one more promotion next year before starting to save',
          sub: 'Add more inflow without fixing the balancing loop.',
          correct: false,
          feedback: 'Adding more money into the exact same single-account structure produces the exact same $0 balance.'
        }
      ],
      takeaway:
        'If you keep ending up back where you started, stop pushing willpower. Find the loop pulling you back and change the setup once.'
    },
    {
      id: 'sys-credit-card-gap',
      module: 'systems-thinking',
      step: 2,
      title: 'Stop Fixes That Fail',
      scenario: 'The Month-End Credit Card Gap',
      domain: 'Personal',
      hook: 'When a quick $250 patch quietly grows into a bigger leak.',
      icon: 'waves',
      story:
        'Near the end of the month, your checking account runs $250 short. Swiping a credit card covers groceries cleanly today—yet next month the gap grows to $320.',
      systemLabel: 'Monthly cash stock drained by rising card repayments and interest',
      layers: [
        {
          label: 'Layer 1 · Surface Event',
          prompt: 'What does the quick fix look like on the day you use it?',
          choices: [
            {
              text: 'Swiping the credit card smoothly covers this week’s $250 shortfall without disruption',
              tag: 'Quick fix',
              correct: true,
              aha: 'Fixes that fail always feel smooth on Day 1—that is why it is so easy to reach for them again.'
            },
            {
              text: 'The card permanently eliminates the monthly shortfall right away',
              tag: 'Illusion',
              correct: false,
              nudge: 'A credit card moves the cost forward by 30 days with interest attached—it never removes it.'
            },
            {
              text: 'Groceries instantly cost less when paid on credit',
              tag: 'Illusion',
              correct: false,
              nudge: 'With unpaid interest, the same groceries actually end up costing more.'
            }
          ]
        },
        {
          label: 'Layer 2 · Hidden Loop / Structure',
          prompt: 'Dive below the waterline. Why did the $250 gap grow to $320 next month?',
          choices: [
            {
              text: 'A reinforcing loop: last month’s card bill plus interest adds a new outflow, making next month’s gap even wider',
              tag: 'Reinforcing loop',
              correct: true,
              aha: 'A reinforcing loop starts small then speeds up—debt feeds unpaid interest, which feeds bigger debt.'
            },
            {
              text: 'You simply forgot to check your total savings balance every single morning',
              tag: 'Stock watching',
              correct: false,
              nudge: 'Staring at the bathtub level every day does not change what flows in or out.'
            },
            {
              text: 'Next month just happened to have one extra calendar day',
              tag: 'Surface excuse',
              correct: false,
              nudge: 'One calendar day does not create an ever-widening monthly gap—the repayment loop does.'
            }
          ]
        },
        {
          label: 'Layer 3 · Leverage Point',
          prompt: 'Hit the bottom of the iceberg. How do you break a reinforcing loop early?',
          choices: [
            {
              text: 'Open a second card with a higher credit limit so you stop hitting the ceiling',
              tag: 'Bigger fix that fails',
              correct: false,
              nudge: 'A higher limit pours fuel onto the exact same reinforcing debt loop.'
            },
            {
              text: 'Cut one recurring monthly outflow right now, stop using the card to patch gaps, and build a small cash slack buffer',
              tag: 'Flow + Slack fix',
              correct: true,
              aha: 'Stop a bad reinforcing loop while it is still small—adjust the real outflows and keep planned cash slack.'
            },
            {
              text: 'Wait until the balance reaches $5,000 before taking it seriously',
              tag: 'Late action',
              correct: false,
              nudge: 'Reinforcing loops accelerate over time; stopping a $250 loop takes a fraction of the effort.'
            }
          ]
        }
      ],
      leverageInsight:
        'Event: $250 gap patched by card. Structure: repayments + interest widen next month’s outflow. Leverage: trim recurring outflows early and keep cash slack.',
      moves: [
        {
          id: 'a',
          title: 'Open a second credit card with a bigger limit so month-end gaps feel less stressful',
          sub: 'Scale up the same quick fix.',
          correct: false,
          feedback: 'If you need the same fix more and more often, the fix has become the problem.'
        },
        {
          id: 'b',
          title: 'Cancel two unused subscriptions, stop patching gaps with the card, and build a small cash slack cushion',
          sub: 'Changes the real outflow early and protects against surprises.',
          correct: true
        },
        {
          id: 'c',
          title: 'Check your checking balance five times a day without changing any monthly bills',
          sub: 'Watch the stock without changing inflows or outflows.',
          correct: false,
          feedback: 'A stock only moves when you change what flows in or out.'
        }
      ],
      takeaway:
        'Before using a quick fix, check if it makes next month worse. When a reinforcing loop starts, stop it while it is still small.'
    },
    {
      id: 'sys-kitchen-grill',
      module: 'systems-thinking',
      step: 3,
      title: 'Find the Bottleneck',
      scenario: 'The 15-Meal Kitchen Grill',
      domain: 'Work',
      hook: 'Four steps run at 40 meals/hr—one grill caps the entire restaurant.',
      icon: 'bars',
      story:
        'A busy restaurant wants to serve more dinner tables per hour. Four kitchen steps already handle 40 meals an hour, while the grill handles only 15.',
      systemLabel: '5-step dinner line: Prep (40) → Chop (40) → Grill (15) → Plate (40) → Serve (40)',
      tool: 'bottleneck',
      bars: [
        { id: 'prep', name: 'Prep', rate: 40, isBottleneck: false },
        { id: 'chop', name: 'Chop', rate: 40, isBottleneck: false },
        { id: 'grill', name: 'Grill', rate: 15, isBottleneck: true },
        { id: 'plate', name: 'Plate', rate: 40, isBottleneck: false },
        { id: 'serve', name: 'Serve', rate: 40, isBottleneck: false }
      ],
      layers: [
        {
          label: 'Layer 1 · Surface Event',
          prompt: 'What do guests and the owner notice every Friday night?',
          choices: [
            {
              text: 'Long dinner waits and stuck orders—even though almost every station works fast',
              tag: 'Surface event',
              correct: true,
              aha: 'A hardworking team can still deliver slow output when one narrow step caps the entire chain.'
            },
            {
              text: 'Nobody in the kitchen knows how to cook quickly',
              tag: 'Blame people',
              correct: false,
              nudge: 'Four of the five stations are already moving at 40 meals an hour.'
            },
            {
              text: 'Too few guests are walking through the front door',
              tag: 'Wrong symptom',
              correct: false,
              nudge: 'Demand is already there—tables are waiting on food leaving the kitchen.'
            }
          ]
        },
        {
          label: 'Layer 2 · Hidden Loop / Structure',
          prompt: 'Dive below the waterline. Why does speeding up plating or hiring faster waiters change nothing?',
          choices: [
            {
              text: 'The grill is the single 15-meal/hr bottleneck—improving any other step just piles up waiting ingredients',
              tag: 'Bottleneck',
              correct: true,
              aha: 'Improving any step other than the bottleneck is wasted work—the slowest step sets the pace for the whole system.'
            },
            {
              text: 'Faster servers actually scare diners into eating slower',
              tag: 'Distraction',
              correct: false,
              nudge: 'Servers can only carry meals that have actually come off the grill.'
            },
            {
              text: 'All five steps must always be upgraded at the exact same time to gain one extra meal',
              tag: 'Overbuilding',
              correct: false,
              nudge: 'Only the slowest step limits total output right now—focus all effort there first.'
            }
          ]
        },
        {
          label: 'Layer 3 · Leverage Point',
          prompt: 'Hit the bottom of the iceberg. Where should the owner spend every dollar and minute?',
          choices: [
            {
              text: 'Buy a faster vegetable chopper so Chop jumps from 40 to 60 meals/hr',
              tag: 'Non-bottleneck',
              correct: false,
              nudge: 'Chopping 60 meals/hr when the grill cooks 15 just creates a taller mountain of chopped onions.'
            },
            {
              text: 'Upgrade only the grill (or shift dishes off it)—then check which step becomes the new bottleneck next',
              tag: 'Fix the bottleneck',
              correct: true,
              aha: 'Fix only where things get stuck. Once the grill speeds up, a new slowest step will appear—so check again.'
            },
            {
              text: 'Tell the whole staff to work 20% harder across every station',
              tag: 'Push harder',
              correct: false,
              nudge: 'When growth hits a limit, doing more of the same across non-bottleneck steps burns everyone out for zero gain.'
            }
          ]
        }
      ],
      leverageInsight:
        'Event: slow Friday service. Structure: Grill at 15/hr caps all four 40/hr steps. Leverage: relieve only the grill, then re-check the next slowest step.',
      moves: [
        {
          id: 'a',
          title: 'Hire two extra servers and buy a faster vegetable chopper to boost overall speed',
          sub: 'Upgrade stations that are already at 40/hr.',
          correct: false,
          feedback: 'Total restaurant output stays locked at 15 meals/hr while payroll climbs.'
        },
        {
          id: 'b',
          title: 'Add grill capacity (or move two popular dishes to the oven), then check where the new bottleneck shifts',
          sub: 'Focuses 100% of effort on the single limiting step.',
          correct: true
        },
        {
          id: 'c',
          title: 'Run a 15-minute pep talk asking every station to move faster during dinner rush',
          sub: 'Ask for more effort without removing the physical limit.',
          correct: false,
          feedback: 'Pep talks cannot fit 25 steaks onto a 15-steak grill.'
        }
      ],
      takeaway:
        'List every step between you and the result. Fix only the single step where things get stuck—then check again when the bottleneck moves.'
    },
    {
      id: 'sys-six-step-habit',
      module: 'systems-thinking',
      step: 4,
      title: 'Trust the Delay & Setup',
      scenario: 'The Six-Step Morning Habit',
      domain: 'Personal',
      hook: 'Quitting on day 10 while fighting a cluttered six-step setup.',
      icon: 'sun',
      story:
        'You want to stretch and read every weekday morning. Right now the mat is buried in a closet, the book is downstairs, your calendar is packed to the minute, and on day 10 nothing feels different yet.',
      systemLabel: 'Six steps to start + zero visible payoff in week two + zero morning slack',
      layers: [
        {
          label: 'Layer 1 · Surface Event',
          prompt: 'What happens by the end of week two?',
          choices: [
            {
              text: 'You skip one rushed morning, see zero visible results yet, and feel ready to quit the whole routine',
              tag: 'Surface event',
              correct: true,
              aha: 'Just like turning a slow shower tap too far, judging too early during a delay makes people quit right before results arrive.'
            },
            {
              text: 'You instantly transform your flexibility in four days and get bored',
              tag: 'Too fast',
              correct: false,
              nudge: 'Real body and learning habits carry a natural delay of weeks or months.'
            },
            {
              text: 'Your goal was not big or inspiring enough on paper',
              tag: 'Goal myth',
              correct: false,
              nudge: 'Everyone starting a habit has the exact same goal—goals do not create daily action.'
            }
          ]
        },
        {
          label: 'Layer 2 · Hidden Loop / Structure',
          prompt: 'Dive below the waterline. Why does this routine keep collapsing on busy weekdays?',
          choices: [
            {
              text: 'Six setup steps drain morning willpower, zero schedule slack breaks on one late alarm, and the delay hides progress',
              tag: 'Setup + Delay',
              correct: true,
              aha: 'One step gets done; six steps get skipped. Surroundings and slack shape behavior far more than willpower.'
            },
            {
              text: 'Morning routines only work for people who wake up at 4:30 AM',
              tag: 'Borrowed myth',
              correct: false,
              nudge: 'Timing matters far less than removing friction and keeping one clear daily cue.'
            },
            {
              text: 'Reading and stretching only work if you do a full hour every morning',
              tag: 'All-or-nothing',
              correct: false,
              nudge: 'Pushing harder too early during a delay causes burnout—just like scalding shower water.'
            }
          ]
        },
        {
          label: 'Layer 3 · Leverage Point',
          prompt: 'Hit the bottom of the iceberg. How do you redesign the system so mornings happen automatically?',
          choices: [
            {
              text: 'Unroll the mat with the book on top the night before (one step), keep 15 min of slack, and judge only daily consistency',
              tag: 'Setup + Consistency',
              correct: true,
              aha: 'Make the right action one step to start, leave planned slack for rough days, and judge yourself only on showing up during the delay.'
            },
            {
              text: 'Tape a larger motivational goal quote to the bathroom mirror',
              tag: 'Goal focus',
              correct: false,
              feedback: 'Systems beat goals—a quote does not unpack the closet mat on a sleepy Tuesday.'
            },
            {
              text: 'Double the session to 60 minutes tomorrow to force faster visible results',
              tag: 'Over-correcting',
              correct: false,
              nudge: 'Cranking the tap hotter during a delay leads straight to burnout.'
            }
          ]
        }
      ],
      leverageInsight:
        'Event: quitting on day 10. Structure: 6-step friction + zero slack + normal delay. Leverage: 1-step setup the night before and track consistency first.',
      moves: [
        {
          id: 'a',
          title: 'Write a bolder goal poster and double tomorrow’s session to an hour so results show up faster',
          sub: 'Crank up intensity during the delay.',
          correct: false,
          feedback: 'Pushing harder before the delay finishes makes skipping tomorrow even more likely.'
        },
        {
          id: 'b',
          title: 'Unroll the mat with the book on top each evening, leave 15 minutes of morning slack, and track only whether you showed up',
          sub: 'Turns a 6-step willpower fight into a 1-step system with built-in slack.',
          correct: true
        },
        {
          id: 'c',
          title: 'Keep the closet setup, but set a stricter punishment every time you skip',
          sub: 'Fight the exact same 6-step friction harder.',
          correct: false,
          feedback: 'Willpower is weak—redesign the setup so starting takes one effortless step.'
        }
      ],
      takeaway:
        'Make good habits one step to start, leave planned slack for rough days, and judge only consistency while the delay runs.'
    },
    {
      id: 'sys-anna-projects',
      module: 'systems-thinking',
      step: 5,
      title: 'Push at a Stronger Level',
      scenario: "Anna's Half-Finished Projects",
      domain: 'Work',
      hook: 'Nine-hour days and a growing pile of projects waiting on approval.',
      icon: 'stair',
      story:
        'Anna works nine hours a day yet stares at a growing pile of unfinished design projects: Brief (1 day) → Design (1 day) → Approval (1 week) → Final files (1 day).',
      systemLabel: 'Studio workflow: Brief (1d) → Design (1d) → Approval (7d) → Final files (1d)',
      tool: 'staircase',
      stairs: [
        {
          level: '1. Amounts',
          strength: 'Weakest',
          weak: true,
          note: 'Working 10 hours a day instead of 9 only produces more unapproved drafts waiting in the exact same 1-week queue.'
        },
        {
          level: '2. Habits',
          strength: 'Steady',
          weak: false,
          note: 'Sending a polite approval reminder every Tuesday nudges the flow slightly, but clients can still push reviews off.'
        },
        {
          level: '3. Rules',
          strength: 'Strong',
          weak: false,
          note: 'Decide once in advance: book the approval call on Day 1 AND take zero new projects while 3 wait for approval—clears the pile!'
        },
        {
          level: '4. The aim',
          strength: 'Strongest',
          weak: false,
          note: 'Judge the whole studio by finished shipped work per month instead of how many new briefs get started.'
        }
      ],
      layers: [
        {
          label: 'Layer 1 · Surface Event',
          prompt: 'What does Anna experience at the end of every busy week?',
          choices: [
            {
              text: 'Exhausting nine-hour days while the pile of half-finished projects keeps getting taller',
              tag: 'Surface event',
              correct: true,
              aha: 'Being busy all day and finishing almost nothing is a classic sign of a broken system flow.'
            },
            {
              text: 'Anna designs far too slowly and needs faster keyboard shortcuts',
              tag: 'Wrong diagnosis',
              correct: false,
              nudge: 'Her design step already takes just one day—shortcuts will not shrink a seven-day approval wait.'
            },
            {
              text: 'Clients do not like her design style anymore',
              tag: 'Assumption',
              correct: false,
              nudge: 'Projects are sitting in unscheduled approval queues, not being rejected.'
            }
          ]
        },
        {
          label: 'Layer 2 · Hidden Loop / Structure',
          prompt: 'Dive below the waterline. Why did working longer hours actually make the pile worse?',
          choices: [
            {
              text: 'New briefs enter daily while Approval takes a full week—so extra design hours just feed more waiting drafts into the bottleneck',
              tag: 'Bottleneck + Flow',
              correct: true,
              aha: 'Before changing one part (your hours), look at what stays the same around it: the 7-day approval bottleneck.'
            },
            {
              text: 'Nine hours is simply not long enough—eleven-hour days would clear everything',
              tag: 'Amounts trap',
              correct: false,
              nudge: 'If a change at the Amounts level has failed twice, pushing harder at the same level will not clear a bottleneck.'
            },
            {
              text: 'Designers naturally cannot finish more than one project a month',
              tag: 'False limit',
              correct: false,
              nudge: 'Each project only takes 3 days of actual studio work—the delay is all in unbooked approvals.'
            }
          ]
        },
        {
          label: 'Layer 3 · Leverage Point',
          prompt: 'Hit the bottom of the iceberg. Which higher-level rule unlocks the entire studio?',
          choices: [
            {
              text: 'Hire a junior designer so the studio can start twice as many briefs every week',
              tag: 'Worse pileup',
              correct: false,
              nudge: 'Starting twice as many briefs ahead of a 1-week approval wait just doubles the unfinished pile.'
            },
            {
              text: 'Move from Amounts to Rules: book the client approval call on Day 1 and take no new project while 3 are waiting',
              tag: 'Rule-level push',
              correct: true,
              aha: 'Moving up the staircase from Amounts to Rules fixes the bottleneck permanently—and changes the aim to finished work.'
            },
            {
              text: 'Skip the Brief step to save one day up front',
              tag: 'Broken quality',
              correct: false,
              nudge: 'Skipping the brief creates messy revisions that make the 1-week approval bottleneck even slower.'
            }
          ]
        }
      ],
      leverageInsight:
        'Event: busy all day, pile growing. Structure: 1-week approval bottleneck + unlimited new briefs. Leverage: set a Rule—book approval Day 1 + cap waiting projects at 3.',
      moves: [
        {
          id: 'a',
          title: 'Work ten-hour days and speed up the Design step from 1 day to half a day',
          sub: 'Push harder at Level 1 (Amounts).',
          correct: false,
          feedback: 'Faster drafts ahead of a 7-day approval wait only build a taller pile of unfinished work.'
        },
        {
          id: 'b',
          title: 'Hire a junior designer to open even more briefs each week',
          sub: 'Increase inflow into the same bottleneck.',
          correct: false,
          feedback: 'More inflow into a clogged approval step makes the unfinished backlog grow twice as fast.'
        },
        {
          id: 'c',
          title: 'Set a studio rule: book the client approval call on Day 1 and start no new project while 3 are waiting',
          sub: 'What Anna did—moving up to Rules right at the bottleneck.',
          correct: true
        }
      ],
      takeaway:
        'If pushing harder has failed twice, stop pushing at the same level. Move up the staircase—from Amounts to Habits, Rules, or the Aim.'
    }
  ];

  // =========================================================================
  // Module 3B Curriculum — Systems Thinking Part 2: Mastery (5 Iconic Stones)
  // =========================================================================

  const SYS2_SESSIONS = [
    {
      id: 'sys2-yellowstone-wolves',
      module: 'systems-thinking-part-2',
      step: 1,
      title: 'Find the Keystone Connection',
      scenario: "Yellowstone's 14 Wolves & Moving Rivers",
      domain: 'Personal',
      hook: 'Changing one keystone link reshaped elk grazing, regrew willow forests, and even narrowed winding rivers.',
      icon: 'graph',
      story:
        'For seventy years after wolves disappeared from Yellowstone, riverbank willow trees vanished, beavers left, and riverbanks eroded—even when park rangers tried replanting saplings by hand.',
      systemLabel: 'Valley ecosystem: Wolves ↔ Elk grazing ↔ Riverbank willows ↔ Beavers ↔ River channels',
      tool: 'keystone',
      keystoneNodes: [
        {
          id: 'river',
          tag: '1 outgoing arrow',
          title: 'River channels',
          isKeystone: false,
          note: 'River erosion is a downstream symptom—stabilizing banks by hand fights the water without restoring tree roots.'
        },
        {
          id: 'willows',
          tag: '2 outgoing arrows',
          title: 'Riverbank willows',
          isKeystone: false,
          note: 'Willows hold soil and feed beavers—but planting new saplings failed because elk ate them as fast as rangers planted them.'
        },
        {
          id: 'elk',
          tag: '2 outgoing arrows',
          title: 'Elk herd grazing',
          isKeystone: false,
          note: 'Elk camped permanently on open valleys only because nothing made them keep moving.'
        },
        {
          id: 'wolves',
          tag: '4 outgoing arrows · Keystone ✓',
          title: '14 Wolves (Keystone link)',
          isKeystone: true,
          note: 'Keystone found ✓! Reintroducing 14 wolves changed elk behavior first—freeing willows to regrow, bringing back beavers, and stabilizing whole rivers.'
        }
      ],
      layers: [
        {
          label: 'Layer 1 · Surface Event',
          prompt: 'First, spot the visible surface symptom rangers tried to patch for decades.',
          choices: [
            {
              text: 'Riverbanks erode, willow saplings vanish, and beaver ponds disappear across the valley',
              tag: 'Surface event',
              correct: true,
              aha: 'Eroding banks and bare valleys are real—but they sit at the very top of the iceberg.'
            },
            {
              text: 'Yellowstone suddenly stopped receiving enough rain to grow trees',
              tag: 'Wrong cause',
              correct: false,
              nudge: 'Rainfall had not vanished—young saplings sprouted every spring and were eaten immediately.'
            },
            {
              text: 'The park simply needed prettier trail signs near the river',
              tag: 'Distraction',
              correct: false,
              nudge: 'Look at the biological feedback chain shaping the valley, not visitor signage.'
            }
          ]
        },
        {
          label: 'Layer 2 · Hidden Loop / Structure',
          prompt: 'Dive below the waterline. Why did hand-planting new trees keep failing?',
          choices: [
            {
              text: 'Park rangers did not plant saplings quickly enough each spring',
              tag: 'Amounts trap',
              correct: false,
              nudge: 'Planting more saplings into the exact same grazing loop just feeds the elk a bigger buffet.'
            },
            {
              text: 'Missing top-down feedback: with zero predators, elk camped permanently on riverbanks and ate every sapling before roots could hold soil',
              tag: 'Broken feedback link',
              correct: true,
              aha: 'In a real system, the connections matter more than any single part—removing one feedback link rewired the whole valley.'
            },
            {
              text: 'Beavers randomly decided to migrate to another mountain range',
              tag: 'Surface guess',
              correct: false,
              nudge: 'Beavers vanished because the willow trees they depended on for food and dams were gone.'
            }
          ]
        },
        {
          label: 'Layer 3 · Leverage Point',
          prompt: 'Hit the bottom of the iceberg. Where did one small structural push reshape the whole landscape?',
          choices: [
            {
              text: 'Pour concrete walls along every eroding riverbank in the park',
              tag: 'Fighting symptoms',
              correct: false,
              nudge: 'Concrete fights the river directly while leaving the overgrazed valley completely unchanged.'
            },
            {
              text: 'Restore the keystone feedback link (14 wolves)—elk kept moving, willows quintupled, beavers returned, and rivers narrowed naturally',
              tag: 'Keystone leverage',
              correct: true,
              aha: 'Circle the piece on your one-page map with the most arrows leaving it—one small keystone change cascades across the entire system.'
            },
            {
              text: 'Hire ten times more seasonal workers to guard individual willow bushes all summer',
              tag: 'Daily effort',
              correct: false,
              nudge: 'Constant manual effort stops the moment budgets run out; a restored feedback loop works on its own.'
            }
          ]
        }
      ],
      leverageInsight:
        'Event: bare eroding riverbanks. Structure: missing predator feedback let elk camp on saplings. Leverage: restore the keystone node with the most outgoing arrows.',
      moves: [
        {
          id: 'a',
          title: 'Triple the annual budget for hand-planting willow saplings and reinforcing banks with rock walls',
          sub: 'Pour more effort into downstream symptoms.',
          correct: false,
          feedback: 'As long as elk camp unchallenged on the riverbanks, new saplings keep disappearing.'
        },
        {
          id: 'b',
          title: 'Restore the keystone feedback connection (reintroduce wolves) so elk movement, willows, beavers, and riverbanks recover as a self-sustaining loop',
          sub: 'Pushes at the single node with the most outgoing causal arrows.',
          correct: true
        },
        {
          id: 'c',
          title: 'Truck in twenty new beavers right away before any trees have regrown',
          sub: 'Replace one downstream part while everything around it stays the same.',
          correct: false,
          feedback: 'Replacing one part without fixing the surrounding connections means the new part fails just like the old one.'
        }
      ],
      takeaway:
        'Draw the connections first and circle the piece with the most arrows leaving it. Restoring one keystone link beats endlessly patching downstream symptoms.'
    },
    {
      id: 'sys2-beer-game',
      module: 'systems-thinking-part-2',
      step: 2,
      title: 'Tame Delays & The Bullwhip Effect',
      scenario: "MIT's Beer Distribution Game",
      domain: 'Work',
      hook: 'A tiny 10% retail bump caused wild 400% factory crashes—because managers ignored orders already in transit.',
      icon: 'pulse',
      story:
        'In MIT’s classic supply-chain simulation, customer demand rises just once from 4 cases to 8 cases a week and stays flat. Yet four weeks of shipping and order delays make every manager panic—triggering huge shortages followed by overflowing warehouses.',
      systemLabel: '4-stage chain with 4-week lag: Retailer → Wholesaler → Distributor → Factory',
      tool: 'delay-sim',
      delayModes: [
        {
          id: 'panic',
          label: 'Panic Ordering (Ignore Pipeline)',
          pill: '400% swing',
          bars: [22, 48, 96, 30, 88, 18],
          note: 'Panic mode: because orders take 4 weeks to arrive, you keep ordering every week shelves look empty—then get buried in a tidal wave of delayed stock.'
        },
        {
          id: 'damped',
          label: 'Count In-Transit + Share Demand',
          pill: '15% calm band ✓',
          bars: [36, 46, 52, 50, 49, 50],
          note: 'Damped mode ✓! Counting orders already in transit and sharing live retail sales shrinks the wild bullwhip wave into a smooth, steady line.'
        }
      ],
      layers: [
        {
          label: 'Layer 1 · Surface Event',
          prompt: 'What does every manager along the chain experience over twelve weeks?',
          choices: [
            {
              text: 'Painful stockouts followed suddenly by massive overflowing warehouses nobody can clear',
              tag: 'Boom-bust swing',
              correct: true,
              aha: 'Wild oscillation—swinging from empty to flooded—is the unmistakable signature of reacting too hard inside a delay.'
            },
            {
              text: 'Customer demand wildly zig-zagging up and down every single Friday',
              tag: 'Wrong blame',
              correct: false,
              nudge: 'The shocking twist of MIT’s Beer Game: actual customer demand jumped just ONCE and stayed completely flat!'
            },
            {
              text: 'Smooth, effortless inventory levels across all four stages',
              tag: 'Unrealistic',
              correct: false,
              nudge: 'Without seeing the pipeline, almost every human team—including senior executives—creates massive swings.'
            }
          ]
        },
        {
          label: 'Layer 2 · Hidden Loop / Structure',
          prompt: 'Dive below the waterline. Why did a single small demand step create a 400% factory rollercoaster?',
          choices: [
            {
              text: 'The factory manager was uniquely incompetent compared to the retailer',
              tag: 'Blame people',
              correct: false,
              nudge: 'Put completely different people in the exact same seats and the exact same bullwhip wave returns—the structure produces the behavior.'
            },
            {
              text: 'Hidden pipeline delays: each stage double-ordered while earlier shipments were still in transit, magnifying small changes up the chain',
              tag: 'Delay + Amplification',
              correct: true,
              aha: 'Just like cranking a slow shower tap hotter, ignoring what is already traveling through the pipe guarantees a scalding overshoot.'
            },
            {
              text: 'Shipping trucks moved too quickly for warehouses to unload',
              tag: 'Wrong cause',
              correct: false,
              nudge: 'Long lag times—not fast delivery—created the blind panic.'
            }
          ]
        },
        {
          label: 'Layer 3 · Leverage Point',
          prompt: 'Hit the bottom of the iceberg. How do you stop the bullwhip wave permanently?',
          choices: [
            {
              text: 'Fire the current warehouse managers and hire tougher negotiators',
              tag: 'Swap parts',
              correct: false,
              nudge: 'Replacing people without fixing the information delay reproduces the exact same swings next quarter.'
            },
            {
              text: 'Share real end-customer demand across every stage and enforce a rule to count in-transit orders before ordering more',
              tag: 'Shorten info delay',
              correct: true,
              aha: 'Changing Information Flows—letting the factory see real retail sales directly—collapses the bullwhip without spending a fortune.'
            },
            {
              text: 'Triple every warehouse’s storage space so giant inventory piles fit inside',
              tag: 'Bigger buffer',
              correct: false,
              nudge: 'Bigger warehouses pay to store the mess instead of removing the delay that creates it.'
            }
          ]
        }
      ],
      leverageInsight:
        'Event: empty shelves then flooded warehouses. Structure: 4-week delays + blind local ordering. Leverage: share real customer demand and count orders already in transit.',
      moves: [
        {
          id: 'a',
          title: 'Replace the distributor team and tell everyone to double order sizes faster when shelves dip',
          sub: 'Swap people and turn the shower tap even harder.',
          correct: false,
          feedback: 'Bigger panic orders inside a 4-week delay double the boom-and-bust crash.'
        },
        {
          id: 'b',
          title: 'Expose live end-customer demand to every stage and require every order to subtract stock already in transit',
          sub: 'Fixes the information delay and damps the oscillation at the source.',
          correct: true
        },
        {
          id: 'c',
          title: 'Rent double the emergency warehouse space so overshoots feel less visible',
          sub: 'Add expensive buffers without fixing the feedback loop.',
          correct: false,
          feedback: 'Extra space hides cash trapped in unsold inventory while the bullwhip keeps swinging.'
        }
      ],
      takeaway:
        'When a system swings between shortage and flood, stop blaming people. Count what is already in the pipeline and shorten the information delay.'
    },
    {
      id: 'sys2-shifting-burden',
      module: 'systems-thinking-part-2',
      step: 3,
      title: 'Escape "Shifting the Burden"',
      scenario: 'Heroic Firefighting vs. Root Capability',
      domain: 'Work',
      hook: 'Celebrating midnight bug-fix heroes quietly starves the preventive engineering that ends outages.',
      icon: 'bolt',
      story:
        'Every few weeks a critical service crashes on Thursday night. Senior engineers jump in, pull an all-nighter patch, earn company-wide praise on Friday—and push off reliability cleanup for another sprint.',
      systemLabel: 'Two competing loops: Quick Hero Patch (fast relief) vs. Preventive Reliability (slow cure)',
      tool: 'archetype',
      archetypeLoops: [
        {
          id: 'symptomatic',
          cond: 'Loop 1 · Fast Relief',
          action: 'Heroic Quick Patch',
          note: 'Gets the site back up by Friday morning and earns loud Slack applause—making firefighting feel urgent and heroic.'
        },
        {
          id: 'fundamental',
          cond: 'Loop 2 · Slow Cure',
          action: 'Preventive Reliability',
          note: 'Automated tests and clean architecture take weeks to pay off (a delay), so they are the first thing cut during crunch.'
        },
        {
          id: 'erosion',
          cond: 'Loop 3 · Hidden Side Effect',
          action: 'Capability Erosion',
          note: 'Every quick patch adds brittle code and exhausts seniors—making next month’s outage bigger and deepening addiction to heroes!'
        }
      ],
      layers: [
        {
          label: 'Layer 1 · Surface Event',
          prompt: 'What repeats every month on the team’s calendar?',
          choices: [
            {
              text: 'Urgent late-night outages saved by exhausted heroes who get applauded Friday morning',
              tag: 'Surface event',
              correct: true,
              aha: 'When the same crisis keeps coming back and the same quick fix keeps saving the day, check for Shifting the Burden.'
            },
            {
              text: 'The team has completely eliminated bugs and sits around with extra time',
              tag: 'Opposite',
              correct: false,
              nudge: 'Everyone is working flat-out—just spending more and more energy patching recurring fires.'
            },
            {
              text: 'Outages only happen once a decade due to random lightning strikes',
              tag: 'One-off myth',
              correct: false,
              nudge: 'When a "freak outage" happens every few weeks, it is a system output, not bad luck.'
            }
          ]
        },
        {
          label: 'Layer 2 · Hidden Loop / Structure',
          prompt: 'Dive below the waterline. Why do outages keep getting MORE frequent even as heroes work harder?',
          choices: [
            {
              text: 'Shifting the Burden: quick patches steal time from preventive work and add fragile debt, eroding the team’s real stability',
              tag: 'Shifting the Burden',
              correct: true,
              aha: 'Peter Senge’s classic archetype: the symptomatic fix relieves pressure today while quietly weakening the fundamental solution.'
            },
            {
              text: 'Senior engineers simply need louder pager alerts so they wake up faster',
              tag: 'Symptom focus',
              correct: false,
              nudge: 'Faster waking speeds up firefighting while leaving the eroding reliability loop untouched.'
            },
            {
              text: 'Preventive engineering never actually prevents outages in software',
              tag: 'False myth',
              correct: false,
              nudge: 'Preventive work has a delay—it feels invisible in week one and transforms reliability by quarter two.'
            }
          ]
        },
        {
          label: 'Layer 3 · Leverage Point',
          prompt: 'Hit the bottom of the iceberg. How do you break addiction to firefighting?',
          choices: [
            {
              text: 'Give bigger spot bonuses every time an engineer pulls a midnight rescue',
              tag: 'Feeds the trap',
              correct: false,
              nudge: 'Paying extra for midnight rescues accidentally rewards keeping fires alive.'
            },
            {
              text: 'Ring-fence 25% of every sprint for preventive reliability (Rule) and celebrate boring zero-incident months (Shift the Aim)',
              tag: 'Rule + Aim shift',
              correct: true,
              aha: 'Protecting the fundamental loop with a hard capacity rule and shifting rewards from rescues to stability breaks the addiction.'
            },
            {
              text: 'Ban engineers from fixing live outages until the rewrite finishes next year',
              tag: 'Reckless',
              correct: false,
              nudge: 'You still stabilize live users when needed—the mastery move is using temporary patches ONLY while strengthening the fundamental cure.'
            }
          ]
        }
      ],
      leverageInsight:
        'Event: monthly midnight heroics. Structure: Shifting the Burden starves preventive work. Leverage: ring-fence sprint reliability capacity and celebrate quiet stability.',
      moves: [
        {
          id: 'a',
          title: 'Create a "Firefighter of the Month" trophy and ask seniors to keep patching outages faster',
          sub: 'Reward the symptomatic loop directly.',
          correct: false,
          feedback: 'Celebrating heroic patches guarantees the team stays addicted to recurring fires.'
        },
        {
          id: 'b',
          title: 'Ring-fence 25% of every sprint strictly for root reliability work and reward zero-incident weeks over midnight rescues',
          sub: 'Breaks Shifting the Burden by protecting the fundamental loop at the Rule and Aim levels.',
          correct: true
        },
        {
          id: 'c',
          title: 'Tell the team to squeeze preventive cleanup into their spare time after regular sprint work',
          sub: 'Leave the fundamental cure unprotected.',
          correct: false,
          feedback: 'Unprotected preventive work always loses to urgent tickets whenever pressure rises.'
        }
      ],
      takeaway:
        'Watch for Shifting the Burden: whenever a quick heroic fix earns applause while starving the real cure, ring-fence capacity for the fundamental fix and change what you celebrate.'
    },
    {
      id: 'sys2-tragedy-commons',
      module: 'systems-thinking-part-2',
      step: 4,
      title: 'Govern a Shared Commons',
      scenario: 'Everyone\'s "Quick 15-Minute Sync"',
      domain: 'Personal',
      hook: 'Each individual invite looks tiny and reasonable—together they shred everyone’s shared focus pool.',
      icon: 'commons',
      story:
        'Across a six-person team, everyone has open access to book "quick 15-minute syncs" on each other’s calendars. Every single invite makes sense to the sender—yet by Wednesday nobody has a single two-hour focus block left.',
      systemLabel: 'Shared pool: Team collective deep-work hours drained by unpriced individual invites',
      tool: 'commons',
      layers: [
        {
          label: 'Layer 1 · Surface Event',
          prompt: 'What shows up on everyone’s calendar by mid-week?',
          choices: [
            {
              text: 'Wall-to-wall fragmented 30-minute meetings that push real deep work into late evenings',
              tag: 'Commons collapse',
              correct: true,
              aha: 'Everyone feels personally busy while collective meaningful output slows to a crawl.'
            },
            {
              text: 'Teammates deliberately trying to sabotage each other’s careers',
              tag: 'Blame people',
              correct: false,
              nudge: 'Nobody is malicious—every sender captures 100% of the convenience while spreading the interruption cost across five peers.'
            },
            {
              text: 'Too much empty white space on everyone’s schedule',
              tag: 'Opposite',
              correct: false,
              nudge: 'Open commons without boundaries almost always get over-harvested, not under-used.'
            }
          ]
        },
        {
          label: 'Layer 2 · Hidden Loop / Structure',
          prompt: 'Dive below the waterline. Why does polite advice ("book fewer meetings!") always fail?',
          choices: [
            {
              text: 'Tragedy of the Commons: each individual gains immediate speed by booking a sync while the focus-fragmentation cost is shared by everyone else',
              tag: 'Tragedy of Commons',
              correct: true,
              aha: 'Garrett Hardin & Elinor Ostrom: when a shared resource has no boundaries or visible feedback, rational individual choices drain it dry.'
            },
            {
              text: 'Calendar apps simply lack enough pastel colors to organize invites',
              tag: 'Cosmetic',
              correct: false,
              nudge: 'Color-coding wall-to-wall interruptions does not restore uninterrupted two-hour maker blocks.'
            },
            {
              text: 'Working from home makes 15-minute syncs completely cost-free',
              tag: 'Hidden cost',
              correct: false,
              nudge: 'A single 15-minute sync dropped at 10:30 AM breaks a three-hour morning into two unusable fragments.'
            }
          ]
        },
        {
          label: 'Layer 3 · Leverage Point',
          prompt: 'Hit the bottom of the iceberg. How did Elinor Ostrom show real teams protect a shared commons?',
          choices: [
            {
              text: 'Send a quarterly reminder asking everyone to "please be mindful of calendars"',
              tag: 'Weak exhortation',
              correct: false,
              nudge: 'Appeals to individual guilt fail in a commons—the first person who holds back just gets booked by everyone else.'
            },
            {
              text: 'Set clear shared boundaries: protected no-meeting maker mornings, visible meeting-hour feedback, and 90-day auto-expiry on recurring invites',
              tag: 'Commons governance',
              correct: true,
              aha: 'Clear boundaries + visible feedback + auto-expiry govern the shared pool automatically—and restore deliberate calendar slack.'
            },
            {
              text: 'Require CEO sign-off for every two-person chat across the company',
              tag: 'Heavy bottleneck',
              correct: false,
              nudge: 'Creating a central approval bottleneck stalls collaboration instead of building light, self-enforcing rules.'
            }
          ]
        }
      ],
      leverageInsight:
        'Event: shredded calendars. Structure: Tragedy of the Commons (private gain, shared cost). Leverage: clear no-meeting boundaries, visible usage, and auto-expiring recurring invites.',
      moves: [
        {
          id: 'a',
          title: 'Post a friendly Slack message asking teammates to try harder to book fewer quick syncs',
          sub: 'Rely on voluntary restraint inside an open commons.',
          correct: false,
          feedback: 'Voluntary restraint collapses within two weeks because every single new invite feels like an exception.'
        },
        {
          id: 'b',
          title: 'Establish shared commons rules: protect 9 AM–12 PM as no-meeting focus blocks, surface weekly meeting totals, and auto-expire recurring invites every 90 days',
          sub: 'Applies Ostrom’s commons governance directly to shared attention.',
          correct: true
        },
        {
          id: 'c',
          title: 'Block fake "Busy" holds silently on your own calendar while continuing to book quick syncs on teammates',
          sub: 'Protect yourself while letting the team commons collapse.',
          correct: false,
          feedback: 'Private workarounds still leave your collaborators fragmented and slow down shared projects.'
        }
      ],
      takeaway:
        'Whenever rational individual choices drain a shared pool—like team calendars or shared queues—stop preaching restraint. Set clear boundaries, visible feedback, and automatic expiry rules.'
    },
    {
      id: 'sys2-meadows-leverage',
      module: 'systems-thinking-part-2',
      step: 5,
      title: "Climb Meadows's Full Leverage Ladder",
      scenario: 'The Hospital ER Discharge Bottleneck',
      domain: 'Work',
      hook: 'Spending millions on extra ER beds failed twice—fixing 9 AM discharge info unlocked 30% capacity.',
      icon: 'ladder',
      story:
        'A city hospital’s emergency room stays jammed every afternoon. Leadership already spent millions adding 20 new beds—yet within six months wait times climbed right back to four hours.',
      systemLabel: 'Patient flow: ER Intake → Inpatient Ward → Afternoon Discharge Batch → Housekeeping → Clean Bed',
      tool: 'meadows',
      meadowsRungs: [
        {
          num: '1 · Weakest',
          label: 'Numbers / Buffers',
          high: false,
          note: 'Adding 20 more ER beds cost millions and got absorbed inside six months without fixing afternoon discharge jams.'
        },
        {
          num: '2 · Low',
          label: 'Material Delays',
          high: false,
          note: 'Asking cleaners to scrub beds 10% faster barely helps when they are not told a room is empty for 90 minutes.'
        },
        {
          num: '3 · Medium',
          label: 'Balancing Loops',
          high: false,
          note: 'Overflow diversion alerts fire only after the waiting room is already packed—always reacting too late.'
        },
        {
          num: '4 · High ✓',
          label: 'Information Flows',
          high: true,
          note: 'Huge cheap lever ✓! Automatically alerting transport and housekeeping the second a doctor signs discharge cuts turnaround in half.'
        },
        {
          num: '5 · Higher ✓',
          label: 'Rules & Timing',
          high: true,
          note: 'Huge lever ✓! Shifting discharge rounds to 9 AM instead of 3 PM clears inpatient beds BEFORE afternoon ER peaks hit.'
        },
        {
          num: '6 · Strongest ✓',
          label: 'System Aim',
          high: true,
          note: 'Strongest lever ✓! Measuring the whole hospital on safe, smooth door-to-home flow aligns wards, ER, and housekeeping toward one shared goal.'
        }
      ],
      layers: [
        {
          label: 'Layer 1 · Surface Event',
          prompt: 'What problem kept coming back even after the hospital built 20 extra ER beds?',
          choices: [
            {
              text: 'Afternoon ER waiting rooms stay jammed for four hours with admitted patients waiting on inpatient beds',
              tag: 'Repeating jam',
              correct: true,
              aha: 'When adding capacity (Numbers/Buffers) fails twice, stop buying more of the same—climb Meadows’s leverage ladder.'
            },
            {
              text: 'Doctors completely forgot how to diagnose emergency injuries',
              tag: 'Wrong blame',
              correct: false,
              nudge: 'Clinicians are diagnosing quickly—patients are stuck waiting for clean upstairs beds.'
            },
            {
              text: 'The waiting room chairs were arranged in the wrong color scheme',
              tag: 'Cosmetic',
              correct: false,
              nudge: 'Look at patient flow and timing across departments, not lobby decor.'
            }
          ]
        },
        {
          label: 'Layer 2 · Hidden Loop / Structure',
          prompt: 'Dive below the waterline. Why were upstairs beds empty only at 5 PM while ER arrivals peaked at 1 PM?',
          choices: [
            {
              text: 'Batched 3 PM discharges + blind handoffs: housekeeping and transport only learned a bed was free hours after paperwork piled up',
              tag: 'Timing + Info gap',
              correct: true,
              aha: 'Donella Meadows highlighted Information Flows as one of the highest-return, lowest-cost leverage points in any organization.'
            },
            {
              text: 'The hospital simply needed 60 more concrete ER bays to ever catch up',
              tag: 'Numbers trap',
              correct: false,
              nudge: 'More ER bays without fixing upstairs discharge timing just creates a bigger parking lot for waiting patients.'
            },
            {
              text: 'Patients refused to leave the hospital before dinner time',
              tag: 'Assumption',
              correct: false,
              nudge: 'Most recovering patients want to go home earlier—they were waiting on afternoon rounds and transport handoffs.'
            }
          ]
        },
        {
          label: 'Layer 3 · Leverage Point',
          prompt: 'Hit the bottom of the iceberg. Which high-rung Meadows intervention unlocks 30% capacity without building a single wall?',
          choices: [
            {
              text: 'Build another $12M emergency wing with 25 more waiting bays',
              tag: 'Rung 1 · Weak',
              correct: false,
              nudge: 'Spending millions on Rung 1 (Buffers) failed before and will get absorbed again.'
            },
            {
              text: 'Climb to Information Flows & Rules: run discharge rounds at 9 AM and trigger automatic housekeeping/transport alerts the instant a bed clears',
              tag: 'Rungs 4–6 · Mastery',
              correct: true,
              aha: 'Aligning Information Flows (who sees what when), Rules (9 AM discharge timing), and System Aim (whole-hospital flow) outperforms brute-force spending.'
            },
            {
              text: 'Put up posters urging ER nurses to walk 15% faster between bays',
              tag: 'Willpower push',
              correct: false,
              nudge: 'Faster ER nurses cannot teleport patients into uncleaned upstairs rooms.'
            }
          ]
        }
      ],
      leverageInsight:
        'Event: jammed ER despite 20 new beds. Structure: 3 PM discharge batching + blind housekeeping handoffs. Leverage: climb Meadows’s ladder to Information Flows & 9 AM Rules.',
      moves: [
        {
          id: 'a',
          title: 'Approve a $12M expansion to add 25 more ER bays and hire more intake clerks',
          sub: 'Keep pushing on Rung 1 (Buffers & Numbers).',
          correct: false,
          feedback: 'Adding upstream bays while upstairs discharges jam at 4 PM only stores more waiting patients.'
        },
        {
          id: 'b',
          title: 'Move discharge rounds to 9 AM, auto-notify housekeeping and transport the instant discharge is confirmed, and measure whole-hospital flow',
          sub: 'Uses Meadows’s high-leverage rungs: Information Flows, Rules, and System Aim.',
          correct: true
        },
        {
          id: 'c',
          title: 'Tell housekeeping staff to check every floor manually every 20 minutes looking for empty rooms',
          sub: 'Replace a missing information link with extra legwork.',
          correct: false,
          feedback: 'Manual room hunting wastes staff energy when one instant status signal solves the handoff cleanly.'
        }
      ],
      takeaway:
        'When adding more money, hours, or space fails twice, climb Meadows’s ladder—changing Information Flows, Rules, and the System Aim costs almost nothing and transforms the whole machine.'
    }
  ];

  // =========================================================================
  // Field Guides — 17 First Principles, 15 Second-Order, 17 Systems Thinking
  // =========================================================================

  const SYS_FIELD_GUIDE_FILTERS = [
    { id: 'all', label: 'All 17' },
    { id: 'see', label: 'See the System' },
    { id: 'loops', label: 'Loops & Delays' },
    { id: 'leverage', label: 'Leverage & Flow' }
  ];

  const SYS_FIELD_GUIDE_RULES = [
    {
      num: '01',
      cat: 'see',
      catLabel: 'See the System',
      title: 'Look Below the Event',
      example: 'Running out of money before payday once is an event; every month is a pattern; all money sitting in one account spent as it arrives is the structure.',
      rule: 'When the same problem happens twice, stop just fixing it. Look at what happened right before it both times. That is usually where the cause is.'
    },
    {
      num: '02',
      cat: 'see',
      catLabel: 'See the System',
      title: 'What a System Is',
      example: 'A heap of sand has parts, not connections. Replacing one part in a real system while connections and purpose stay the same brings the old result back.',
      rule: 'Before you change one thing in your life, look at everything around it that will stay the same. If all of that stays the same, the old problem will probably come back.'
    },
    {
      num: '03',
      cat: 'see',
      catLabel: 'See the System',
      title: 'Stocks and Flows',
      example: 'Like water in a bathtub (Inflow → Stock → Outflow), you can only change what flows in and out—the total level moves slowly.',
      rule: 'Decide what you want more of, such as savings. Write down what adds to it and what takes away from it. Work on those two things, and stop checking the total every day.'
    },
    {
      num: '04',
      cat: 'loops',
      catLabel: 'Loops & Delays',
      title: 'Reinforcing Loops',
      example: 'Savings earn interest that grows into larger savings—or unpaid debt adds interest that grows into bigger debt. Both start slowly, then speed up.',
      rule: 'Look for something in your life that keeps feeding itself and getting worse, like a growing debt. Stop it early, while it is still small.'
    },
    {
      num: '05',
      cat: 'loops',
      catLabel: 'Loops & Delays',
      title: 'Balancing Loops',
      example: 'A thermostat pulls room temperature right back to 20°C—just like body weight drifts back after a crash diet until the set level itself changes.',
      rule: 'If you keep ending up back where you started, more willpower will not fix it. Find what keeps pulling you back and change that first.'
    },
    {
      num: '06',
      cat: 'loops',
      catLabel: 'Loops & Delays',
      title: 'Delays',
      example: 'Turning a slow shower tap hotter because nothing happened yet ends in scalding water. Life delays last months, making people quit right before results arrive.',
      rule: 'After you make a change, give it time to work. At first, judge yourself only on whether you kept doing it, not on the result.'
    },
    {
      num: '07',
      cat: 'loops',
      catLabel: 'Loops & Delays',
      title: 'Limits to Growth',
      example: 'A solo business owner grows as fast as they can work, then runs out of hours. The method that created growth cannot remove the limit.',
      rule: 'When your progress stops, doing more of the same will not help. Find out what you have run out of, and fix that.'
    },
    {
      num: '08',
      cat: 'leverage',
      catLabel: 'Leverage & Flow',
      title: 'Bottlenecks',
      example: 'Four kitchen steps handle 40 meals/hr while the grill handles only 15/hr. Hiring faster servers changes nothing; only improving the grill raises output.',
      rule: 'Write down every step between you and what you want. Find the step where things get stuck, and fix only that one. After that, a different step will be the slowest, so check again.'
    },
    {
      num: '09',
      cat: 'leverage',
      catLabel: 'Leverage & Flow',
      title: 'Leverage Points',
      example: 'One small push can create a large result: setting up a single automatic payday transfer works every month without daily willpower.',
      rule: 'Before you put in daily effort, look for a change you can make once that will keep working on its own.'
    },
    {
      num: '10',
      cat: 'see',
      catLabel: 'See the System',
      title: 'Systems Over Goals',
      example: 'Everyone starting a diet shares the exact same goal; only the daily routine produces lasting results.',
      rule: 'For every goal, decide what you will do each day and at what time. Then focus on doing that, not on the goal.'
    },
    {
      num: '11',
      cat: 'see',
      catLabel: 'See the System',
      title: 'The Setup Produces the Behaviour',
      example: 'One step gets done; six steps get skipped. Willpower is weak while your surroundings quietly shape every decision all day.',
      rule: 'Make the things you want to do easy to start, and make the things you want to avoid hard to reach.'
    },
    {
      num: '12',
      cat: 'loops',
      catLabel: 'Loops & Delays',
      title: 'Fixes That Fail',
      example: 'Covering a month-end cash gap with a credit card adds repayment plus interest next month—making the gap wider so the card comes out again.',
      rule: 'Before you use a quick fix, ask whether it will make the problem worse later. If you need the same fix more and more often, the fix has become the problem.'
    },
    {
      num: '13',
      cat: 'loops',
      catLabel: 'Loops & Delays',
      title: 'Slack',
      example: 'A schedule packed to 100% capacity collapses on one late train; intentional spare time and savings (slack) keep everything standing on a bad day.',
      rule: 'Leave some of your money and some of your time unplanned on purpose, so one surprise does not knock everything over.'
    },
    {
      num: '14',
      cat: 'leverage',
      catLabel: 'Leverage & Flow',
      title: 'Worked Case: The Pay Rise That Changes Nothing (Tom)',
      example: 'Tom’s $600 raise vanished into rising spending until he set up an automatic $600 payday transfer before he could spend it.',
      rule: 'Change the default flow ahead of the balancing loop so the new outcome happens automatically.'
    },
    {
      num: '15',
      cat: 'leverage',
      catLabel: 'Leverage & Flow',
      title: 'Worked Case: Busy All Day, Nothing Finished (Anna)',
      example: 'Anna’s 9-hour days piled up drafts ahead of a 1-week approval bottleneck. Booking approval Day 1 and capping waiting projects at 3 cleared the backlog.',
      rule: 'Stop pouring extra hours into upstream work; put a rule right at the bottleneck.'
    },
    {
      num: '16',
      cat: 'see',
      catLabel: 'See the System',
      title: 'How to Draw a System on One Page',
      example: 'Write the stock in the middle, inflows on the left, outflows on the right, draw arrows, mark loops, and circle the item with the most arrows leaving it.',
      rule: 'Draw the stock, inflows, outflows, and loops on one page—then start with the piece that has the most arrows leaving it.'
    },
    {
      num: '17',
      cat: 'leverage',
      catLabel: 'Leverage & Flow',
      title: 'Four Places to Push (Weakest to Strongest)',
      example: '1. Amounts (weakest, absorbed) → 2. Habits (changes a flow) → 3. Rules (decide once, e.g. "no phone in bedroom") → 4. The aim (strongest).',
      rule: 'If a change has failed twice, stop trying harder at the same level. Move to the next, stronger level on this list.'
    }
  ];

  const FP_FIELD_GUIDE_FILTERS = [
    { id: 'all', label: 'All 17' },
    { id: 'spot', label: 'Spot Assumptions' },
    { id: 'dig', label: 'Dig & Simplify' },
    { id: 'rebuild', label: 'Rebuild & Test' }
  ];

  const FP_FIELD_GUIDE_RULES = [
    {
      num: '01',
      cat: 'spot',
      catLabel: 'Spot Assumptions',
      title: 'Copying vs. Reasoning',
      example: 'Choosing an accounting degree only because your parents and older brother became accountants.',
      rule: 'When you notice you are doing something because others do it, stop and check whether their reasons are also true for you.'
    },
    {
      num: '02',
      cat: 'spot',
      catLabel: 'Spot Assumptions',
      title: 'What a First Principle Is (Aristotle)',
      example: 'Every opinion sits in a pyramid of beliefs resting on a few checked facts at the very bottom.',
      rule: 'Treat everything you believe about a problem as open to question, except the facts at the very bottom.'
    },
    {
      num: '03',
      cat: 'spot',
      catLabel: 'Spot Assumptions',
      title: 'Facts vs. Assumptions',
      example: 'Believing "I am bad at maths" for decades because of one failed test at age 12 and a teacher’s sigh.',
      rule: 'Write down everything you believe about the problem. Next to each belief, write "fact" or "assumption". Only count something as a fact if you have checked it yourself.'
    },
    {
      num: '04',
      cat: 'dig',
      catLabel: 'Dig & Simplify',
      title: 'Ask Why Until You Hit the Bottom (Five Whys)',
      example: 'Late for work → leave late → hunt for keys, wallet, and badge → keys have no fixed spot → one bowl by the front door fixes it.',
      rule: 'When a problem keeps happening, ask why it happened, then ask why about your answer. Stop when you reach something you can change directly.'
    },
    {
      num: '05',
      cat: 'dig',
      catLabel: 'Dig & Simplify',
      title: 'Break It Into Parts',
      example: 'Elon Musk priced the raw rocket materials—aluminium, titanium, copper, carbon fibre, and fuel—and found they cost roughly 2% of a finished rocket.',
      rule: 'Split the problem into its parts and look at each one separately. The part that costs the most is often not the part you expected.'
    },
    {
      num: '06',
      cat: 'dig',
      catLabel: 'Dig & Simplify',
      title: 'Find the Real Goal',
      example: 'People do not want a drill; they want a hole in the wall—which a drill, an adhesive hook, or borrowing from a neighbour all solve.',
      rule: 'Before you look for solutions, write down what you are really trying to achieve, in a way that does not mention any solution.'
    },
    {
      num: '07',
      cat: 'spot',
      catLabel: 'Spot Assumptions',
      title: 'Real Limits vs. Inherited Limits',
      example: 'Cutting both ends off a ham for three generations because Grandmother’s oven pan happened to be too small.',
      rule: 'When someone tells you "that is just how it is done", ask who first decided it and why. If the reason no longer applies, neither does the rule.'
    },
    {
      num: '08',
      cat: 'dig',
      catLabel: 'Dig & Simplify',
      title: 'Compare It to the Minimum',
      example: 'Spending 3+ hours every Friday on a 10-page report when your manager only checks 3 numbers (a 20-minute minimum).',
      rule: 'For anything that takes a lot of your time or money, work out the smallest version that would still do the job. Then ask why you are doing more than that.'
    },
    {
      num: '09',
      cat: 'rebuild',
      catLabel: 'Rebuild & Test',
      title: 'Rebuild From the Ground Up',
      example: 'SpaceX bought raw materials, built rocket parts in-house, and engineered boosters that land and fly again.',
      rule: 'Once you have the facts, design your answer from them alone. Compare it with how others do it only after it is finished.'
    },
    {
      num: '10',
      cat: 'dig',
      catLabel: 'Dig & Simplify',
      title: 'Explain It Simply (Feynman)',
      example: 'Reaching for heavy buzzwords or jargon almost always marks the exact spot where real understanding stops.',
      rule: 'Explain the problem out loud to someone who knows nothing about it. Wherever you get stuck or reach for a fancy word, you have found something you do not yet understand.'
    },
    {
      num: '11',
      cat: 'rebuild',
      catLabel: 'Rebuild & Test',
      title: 'Test Before You Trust It',
      example: 'Before quitting your job for a $30 home cake business, bake a small batch and test real sales at a weekend market a few times.',
      rule: 'Find the one belief your new plan depends on most, and test it in a small, cheap way before you commit to the plan.'
    },
    {
      num: '12',
      cat: 'dig',
      catLabel: 'Dig & Simplify',
      title: 'When Not to Use It',
      example: 'Copy how others boil an egg. Save first principles for 3 cases: stuck, large & hard to undo, or everyone copies without knowing why.',
      rule: 'Copy for small, everyday decisions. Save first principles thinking for the problems where you are stuck or where a lot is at stake.'
    },
    {
      num: '13',
      cat: 'rebuild',
      catLabel: 'Rebuild & Test',
      title: 'Worked Case: No Time to Get Fit (Mark)',
      example: 'Mark dropped the 6-hour/week gym assumption and rebuilt from physical facts into 20 minutes of home resistance, 3×/week (1 hour total).',
      rule: 'Strip a "no time" obstacle down to what the body or task truly needs, then rebuild the lightest version that works.'
    },
    {
      num: '14',
      cat: 'rebuild',
      catLabel: 'Rebuild & Test',
      title: 'Worked Case: The Course She Did Not Need (Sara)',
      example: 'Instead of a $40,000, 2-year marketing degree, Sara ran a free local campaign, measured real customer results, and brought that proof to interviews.',
      rule: 'Ask what proof the decision-maker actually wants before paying years and thousands for a traditional credential.'
    },
    {
      num: '15',
      cat: 'spot',
      catLabel: 'Spot Assumptions',
      title: 'Why It Feels Uncomfortable',
      example: 'Asking "Why do we do it this way?" in a meeting feels naive—until the whole room goes quiet because nobody remembers.',
      rule: 'Expect to feel awkward when you ask the basic questions. Ask them anyway, and notice how often nobody has an answer.'
    },
    {
      num: '16',
      cat: 'rebuild',
      catLabel: 'Rebuild & Test',
      title: 'Break Down Any Problem on One Page',
      example: '5 steps: 1) Problem in 1 sentence → 2) List every belief → 3) Cross out unchecked beliefs → 4) Circle facts → 5) Write 3 new solutions from circled facts alone.',
      rule: 'Put the whole problem on one sheet of paper and generate three fresh moves using only your circled facts.'
    },
    {
      num: '17',
      cat: 'spot',
      catLabel: 'Spot Assumptions',
      title: 'Five Questions That Break an Assumption',
      example: 'How do I know this is true? Where did it come from? Who gains if I believe it? What would prove it wrong? What would I do if it were not true?',
      rule: 'Before you make a big decision, run the belief it depends on most through all five questions.'
    }
  ];

  const SO_FIELD_GUIDE_FILTERS = [
    { id: 'all', label: 'All 15' },
    { id: 'traps', label: 'Spotting Traps' },
    { id: 'time', label: 'Time & Patience' },
    { id: 'cases', label: 'Work Cases' }
  ];

  const SO_FIELD_GUIDE_RULES = [
    {
      num: '01',
      cat: 'traps',
      catLabel: 'Spotting Traps',
      title: 'First-Order vs. Second-Order',
      example: 'A new car on credit feels great today, but five years of monthly payments quietly limit which job you can leave and what risks you can take.',
      rule: 'Before a decision, write down what happens straight away, then what that will lead to a year from now. Judge the decision by both.'
    },
    {
      num: '02',
      cat: 'traps',
      catLabel: 'Spotting Traps',
      title: 'Ask "And Then What?"',
      example: 'Quitting on the spot after a bad day brings instant relief—then a months-long job hunt drains six weeks of rent savings until you take a worse job in a hurry.',
      rule: 'Ask "and then what?" at least three times before any decision you cannot easily undo.'
    },
    {
      num: '03',
      cat: 'traps',
      catLabel: 'Spotting Traps',
      title: 'You Can Never Do Just One Thing',
      example: 'Rewarding support staff for closing tickets fast drops closing times—while staff give short answers and close unsolved tickets, causing angrier reopenings.',
      rule: 'When you set a goal or a reward, ask what the easiest way to hit it would be. That is what people will do.'
    },
    {
      num: '04',
      cat: 'traps',
      catLabel: 'Spotting Traps',
      title: 'When the Fix Makes It Worse (Cobra Effect)',
      example: 'A bounty on cobras in Delhi led people to breed snakes for cash—and when the bounty ended, they released them, leaving more cobras than before.',
      rule: 'Before you try to fix a problem by paying for results, ask whether anyone could earn more by keeping the problem going.'
    },
    {
      num: '05',
      cat: 'traps',
      catLabel: 'Spotting Traps',
      title: 'People React to What You Do',
      example: 'A shop cuts prices 20% and wins traffic for a week—until the rival across the street cuts 20% too, leaving both with the same customers and lower pay.',
      rule: 'Before you make a move that affects other people, ask how they are likely to respond, and what your result looks like after they do.'
    },
    {
      num: '06',
      cat: 'time',
      catLabel: 'Time & Patience',
      title: 'Bad Now, Good Later',
      example: 'Studying two evenings a week while working full time feels rough in Year 1—less free time, fewer invites—before creating a compounding career gap in Year 2+.',
      rule: 'When a choice feels bad now, ask what it leads to in a year. If the later result is good, the bad feeling is the price you pay, not a sign you chose wrong.'
    },
    {
      num: '07',
      cat: 'time',
      catLabel: 'Time & Patience',
      title: '10 Minutes, 10 Months, 10 Years',
      example: 'Skipping a close friend’s wedding for a work deadline feels sensible in 10 minutes, forgotten at work in 10 months, and still on the wall in 10 years.',
      rule: 'For any hard choice, write down how you expect to feel about it in ten minutes, ten months and ten years. Give the ten-year answer the most weight.'
    },
    {
      num: '08',
      cat: 'cases',
      catLabel: 'Work Cases',
      title: 'Think One Step Past the Crowd',
      example: 'First-level thinking says "Good company, buy." Howard Marks’s second-level thinking asks if everyone already agrees—meaning the price is already high.',
      rule: 'When everyone agrees on something, ask what they have already done about it. The opportunity is usually in what they have not yet noticed.'
    },
    {
      num: '09',
      cat: 'time',
      catLabel: 'Time & Patience',
      title: 'Playing the Long Game',
      example: 'Jeff Bezos’s 1997 Amazon letter accepted years of losses building warehouses and lower prices until 2003—building a moat rivals chasing quick profit could not catch.',
      rule: 'Look for choices where the first result is bad but the later result is very good. Few people will compete with you for them.'
    },
    {
      num: '10',
      cat: 'time',
      catLabel: 'Time & Patience',
      title: 'Small Effects Add Up',
      example: 'Sleeping one hour less gains an hour on Day 1—by Day 30, hidden fatigue makes you slower, error-prone, and getting less done overall.',
      rule: 'For any daily habit, ask what it will add up to after a year of doing it every day. Judge the habit by that total, not by a single day.'
    },
    {
      num: '11',
      cat: 'traps',
      catLabel: 'Spotting Traps',
      title: 'Map the Chain on Paper',
      example: 'Write your decision at the top, then three rows of ripples below—1st, 2nd, and 3rd order—marking (+) and (-), and read the bottom row first.',
      rule: 'For a big decision, draw at least three rows of effects before you choose. Read the bottom row first.'
    },
    {
      num: '12',
      cat: 'time',
      catLabel: 'Time & Patience',
      title: 'When Not to Use It',
      example: 'Don’t waste second-order energy on lunch or commute turns. Save it for the 3 Gates: big impact, hard to undo, or other people will react.',
      rule: 'Decide small, everyday things quickly. Save second-order thinking for decisions that are big, hard to undo or likely to make other people react.'
    },
    {
      num: '13',
      cat: 'cases',
      catLabel: 'Work Cases',
      title: 'Worked Case: The Promotion',
      example: 'Anna’s +20% manager offer meant +25% hours in meetings (-4% real hourly pay after tax) and rusty design skills. She negotiated a senior design role with part of the raise.',
      rule: 'Check real hourly pay and long-term skill drift—and look for a better third option before saying a flat yes or no.'
    },
    {
      num: '14',
      cat: 'cases',
      catLabel: 'Work Cases',
      title: 'Worked Case: The Big Sale',
      example: 'Instead of a 40%-off week that trains regulars to wait for discounts and sparks rival price cuts, Tom launched a buy-9-get-1 loyalty card whose ripples all pointed up.',
      rule: 'Skip flashy short-term promos that train the wrong habit; pick slower levers where every follow-on effect strengthens your core.'
    },
    {
      num: '15',
      cat: 'time',
      catLabel: 'Time & Patience',
      title: 'Why Most People Stop at Step One',
      example: 'Immediate rewards arrive loudly while second-order payoffs arrive quietly—so 99 people stop at Step One while 1 goes on to Step Two.',
      rule: 'Expect your best decisions to look wrong to other people at first. Judge them by where they lead, not by how they look in the first few weeks.'
    }
  ];

  // First Principles Part 2 — 14-Rule Mastery Field Guide
  const FP2_FIELD_GUIDE_FILTERS = [
    { id: 'all', label: 'All 14' },
    { id: 'check', label: 'Spot & Check' },
    { id: 'strip', label: 'Dig & Strip' },
    { id: 'test', label: 'Rebuild & Test' }
  ];

  const FP2_FIELD_GUIDE_RULES = [
    {
      num: '01',
      cat: 'check',
      catLabel: 'Spot & Check',
      title: 'Three Signs You Are Copying',
      example: 'A solution pops into your head instantly, you know who does it but not why, and you call it what you are "supposed to" do.',
      rule: 'Watch for instant answers, unexplained imitators, and "supposed to" language—they signal a copied solution, not a checked fact.'
    },
    {
      num: '02',
      cat: 'check',
      catLabel: 'Spot & Check',
      title: 'Three Kinds of Fact vs. Custom',
      example: '24 hours in a day (Nature), the exact wording of a contract (Written Rule), and your goal—everything else is Custom.',
      rule: 'Separate what nature fixes, what a written rule actually says, and what you want. Everything else is custom and can change.'
    },
    {
      num: '03',
      cat: 'check',
      catLabel: 'Spot & Check',
      title: 'Check the Source, Not Ten People',
      example: 'Engineers copied John Smeaton’s 1759 lift number for 140 years until the Wright brothers measured 200 wings in a 6-foot wind tunnel.',
      rule: 'Measure it yourself, read the document, or ask the decision-maker. Hearing the same claim from ten people may just be one source repeated.'
    },
    {
      num: '04',
      cat: 'check',
      catLabel: 'Spot & Check',
      title: 'Mark Every Belief F · R · H · G',
      example: 'Put F (checked fact), R (written rule you read), H (habit), or G (guess) on every belief—and write how you checked every F.',
      rule: 'Feeling sure is not checking. If you cannot write how you verified a fact, downgrade it to G or H and test it.'
    },
    {
      num: '05',
      cat: 'strip',
      catLabel: 'Dig & Strip',
      title: 'Strip the Solution From the Goal',
      example: 'Shipping lines asked how to "run ships cheaper"; Malcom McLean asked how to "get goods from factory to customer for less" and cut loading from $5.83 to 16¢/ton.',
      rule: 'Check the nouns in your goal line. If it names a product, method, place, or qualification, a solution is still hiding inside it.'
    },
    {
      num: '06',
      cat: 'strip',
      catLabel: 'Dig & Strip',
      title: 'Stop Before "To Be Happy"',
      example: 'Asking "what is it for?" 3–4 rounds uncovers a real goal; asking 7 times lands on "be happy", which gives nothing to build.',
      rule: 'Stop asking "what is it for?" at the last answer that still tells you what concrete success looks like—with no method inside it.'
    },
    {
      num: '07',
      cat: 'strip',
      catLabel: 'Dig & Strip',
      title: 'Why Leftover Habits Last (Fosbury Flop)',
      example: 'Foam mats replaced sand pits in the 1960s, yet jumpers kept leaping face-down until Dick Fosbury read the one-foot rule and jumped backwards.',
      rule: 'People copy what they see, not why it began. Whenever a limit is not nature, a written rule, or your goal, check if its original reason is gone.'
    },
    {
      num: '08',
      cat: 'strip',
      catLabel: 'Dig & Strip',
      title: 'Check Why Before Dropping a Limit',
      example: 'Reason gone → drop it. Reason still applies → keep it as a fact. No reason found → ask someone experienced, then test.',
      rule: 'Not knowing why a rule exists does not prove it is useless. Find out what it protects against before removing it.'
    },
    {
      num: '09',
      cat: 'strip',
      catLabel: 'Dig & Strip',
      title: 'Avoid the Two "Why?" Traps',
      example: 'Stopping at "someone was careless" blames a person; stopping at "the economy" hits a cause too big to change.',
      rule: 'If your "why?" ends at a person, ask what made the mistake possible. If it ends at something too big, back up one step and find a cause you can change.'
    },
    {
      num: '10',
      cat: 'strip',
      catLabel: 'Dig & Strip',
      title: 'Read Whys Backwards With "Therefore"',
      example: 'No strainer → therefore metal scraps got in → therefore pump shaft wore down → therefore bearing ran dry → therefore fuse blew.',
      rule: 'Test your root-cause chain backwards using "therefore". Wherever one link fails to cause the next, that exact step is wrong.'
    },
    {
      num: '11',
      cat: 'strip',
      catLabel: 'Dig & Strip',
      title: 'Split a Cost on One Sheet of Paper',
      example: 'List every part of the standard solution with its verified cost in dollars or hours, then compare against the smallest version that works.',
      rule: 'Start with the single largest verified line item on your sheet and ask what it is actually paying for.'
    },
    {
      num: '12',
      cat: 'test',
      catLabel: 'Rebuild & Test',
      title: 'Hide the Standard Solution While Rebuilding',
      example: 'Turn the standard solution face-down, draft three routes from checked facts alone, then flip it back over to compare every difference.',
      rule: 'Build at least three routes before judging—your first two are usually the standard solution in disguise; the third uses the facts.'
    },
    {
      num: '13',
      cat: 'test',
      catLabel: 'Rebuild & Test',
      title: 'Shorten the Chain (0.9¹⁰ = 35%)',
      example: 'Ten steps at 90% certainty each only have a 35% chance of all working together—cutting to 3 steps raises odds to 73%.',
      rule: 'When two plans reach the same goal, pick the one with fewer steps—probabilities multiply faster than intuition expects.'
    },
    {
      num: '14',
      cat: 'test',
      catLabel: 'Rebuild & Test',
      title: 'Three Features of a Good Test & How to Ask',
      example: 'Feynman clamped O-ring rubber in iced water. Ask the longest-tenured person "What was the reason for doing it this way?"—never "Why are we still doing this?"',
      rule: 'Test the belief your plan depends on most, keep it cheap, write pass/fail rules beforehand, and ask for reasons with curiosity, not accusation.'
    }
  ];

  // Second-Order Thinking Part 2 — 14-Rule Mastery Field Guide
  const SO2_FIELD_GUIDE_FILTERS = [
    { id: 'all', label: 'All 14' },
    { id: 'incentives', label: 'Incentives & Norms' },
    { id: 'doors', label: 'Doors & Reactions' },
    { id: 'horizon', label: 'Pre-Mortem & Drift' }
  ];

  const SO2_FIELD_GUIDE_RULES = [
    {
      num: '01',
      cat: 'incentives',
      catLabel: 'Incentives & Norms',
      title: 'Price Signals Crowd Out Goodwill (Haifa Daycare)',
      example: 'Charging late parents a small 10-shekel fee turned guilt into cheap overtime babysitting—nearly doubling lateness.',
      rule: 'Never slap a small price tag on a social or moral norm. Once people switch from duty to transaction, goodwill rarely comes back.'
    },
    {
      num: '02',
      cat: 'incentives',
      catLabel: 'Incentives & Norms',
      title: 'Goodhart’s Law (Measures vs. Targets)',
      example: 'Happy banking clients held ~8 accounts, so tying branch pay to an 8-account quota produced millions of fake accounts.',
      rule: 'When a helpful measure becomes a high-stakes target, people optimize the number instead of the reality behind it.'
    },
    {
      num: '03',
      cat: 'incentives',
      catLabel: 'Incentives & Norms',
      title: 'Always Pair Every Metric With a Counter-Metric',
      example: 'Pair new signups with 90-day active retention, or ticket speed with zero 14-day reopenings.',
      rule: 'Never roll out a growth or speed reward alone—pair it with a hard quality or retention guardrail that makes shortcuts worthless.'
    },
    {
      num: '04',
      cat: 'incentives',
      catLabel: 'Incentives & Norms',
      title: 'Incentives Shape Who Stays (Selection Effects)',
      example: 'Impossible sales quotas do not just bend behavior—they quietly drive away your most honest veterans first.',
      rule: 'Before launching a rule or bonus, ask what kind of person will thrive under it—and who will quietly quit in six months.'
    },
    {
      num: '05',
      cat: 'incentives',
      catLabel: 'Incentives & Norms',
      title: 'Asymmetric Norm Reversal',
      example: 'Removing the Haifa daycare fine after 12 weeks never restored punctual pickups—the moral framing stayed broken.',
      rule: 'Treat trust and social norms as one-way doors: they take years to build, days to price away, and almost never snap back on command.'
    },
    {
      num: '06',
      cat: 'doors',
      catLabel: 'Doors & Reactions',
      title: 'Type 1 (One-Way) vs. Type 2 (Two-Way) Doors',
      example: 'A non-refundable 24-month lease is a Type 1 door; testing a newsletter format for 3 weeks is a Type 2 door.',
      rule: 'Decide Type 2 (reversible) doors fast with lightweight tests. Reserve deep second-order mapping for Type 1 (hard-to-undo) doors.'
    },
    {
      num: '07',
      cat: 'doors',
      catLabel: 'Doors & Reactions',
      title: 'Convert One-Way Doors Into Reversible Trials',
      example: 'Instead of signing a 24-month lease for a 10% discount, rent a furnished 30-day sublet and live real Tuesdays first.',
      rule: 'Whenever a big choice feels irreversible, ask what small fee buys a 30-day reversible test before you lock yourself in.'
    },
    {
      num: '08',
      cat: 'doors',
      catLabel: 'Doors & Reactions',
      title: 'Price the Hidden Cost of Giving Up Option Value',
      example: 'A 10% rent discount feels smart in Month 1 until a 4-month break penalty forces you to pass on a better career move in Year 2.',
      rule: 'Keeping an exit door open has real value. Never trade away years of flexibility for a small upfront discount.'
    },
    {
      num: '09',
      cat: 'doors',
      catLabel: 'Doors & Reactions',
      title: 'Chesterton’s Fence',
      example: 'Deleting an "outdated" Friday deploy freeze sped up Monday—and broke Friday night billing batches for 40,000 customers.',
      rule: 'Never tear down a slow rule until you can explain clearly why it was built and who still depends on it.'
    },
    {
      num: '10',
      cat: 'doors',
      catLabel: 'Doors & Reactions',
      title: 'Map Second-Hop Stakeholders Before Shipping',
      example: 'Product squads win Row 1 velocity while Finance, On-Call engineers, and customers absorb the Row 2 and Row 3 fallout.',
      rule: 'List the three groups furthest from your meeting room who will feel your change—and trace how each one will adapt.'
    },
    {
      num: '11',
      cat: 'horizon',
      catLabel: 'Pre-Mortem & Drift',
      title: 'Run Gary Klein’s 5-Minute Pre-Mortem',
      example: 'Instead of asking "Could this fail?", tell the room: "It is 12 months later and this plan failed completely—write down why."',
      rule: 'Assuming failure already happened breaks optimism bias and surfaces hidden second-order traps while they are still cheap to fix.'
    },
    {
      num: '12',
      cat: 'horizon',
      catLabel: 'Pre-Mortem & Drift',
      title: 'Check Negative Compounding (-2%/wk = 0.35×/yr)',
      example: 'Two "tiny" extra recurring commitments steal 45 minutes of sleep a night—leaving you at a fraction of your sharp capacity by Year 1.',
      rule: 'Tiny weekly energy or budget leaks stay invisible in Week 1 and compound relentlessly by Week 52. Multiply every recurring yes by 52.'
    },
    {
      num: '13',
      cat: 'horizon',
      catLabel: 'Pre-Mortem & Drift',
      title: 'Set Pre-Committed Tripwires Upfront',
      example: 'Write before launching: "If 60-day churn climbs past 8% or support load jumps 20%, we pause and revert automatically."',
      rule: 'Decide in advance which concrete warning signal forces a pause—otherwise sunk-cost bias will talk you into riding a bad wave.'
    },
    {
      num: '14',
      cat: 'horizon',
      catLabel: 'Pre-Mortem & Drift',
      title: 'Beware Over-Correcting After a First Failure',
      example: 'One Friday billing outage caused by removing a freeze often triggers a rigid company-wide approval board slower than the original rule.',
      rule: 'After a surprise side effect hits, fix the exact broken link cleanly instead of swinging the pendulum into a heavier new trap.'
    }
  ];

  // Systems Thinking Part 2 — 14-Rule Mastery Field Guide
  const SYS2_FIELD_GUIDE_FILTERS = [
    { id: 'all', label: 'All 14' },
    { id: 'archetypes', label: 'System Archetypes' },
    { id: 'dynamics', label: 'Delays & Commons' },
    { id: 'meadows', label: 'Meadows Leverage' }
  ];

  const SYS2_FIELD_GUIDE_RULES = [
    {
      num: '01',
      cat: 'archetypes',
      catLabel: 'System Archetypes',
      title: 'Circle the Keystone Node (Yellowstone)',
      example: 'Reintroducing 14 wolves reshaped elk grazing, regrew willow forests, brought back beavers, and narrowed winding rivers.',
      rule: 'On any one-page system map, circle the node with the most outgoing causal arrows—one keystone connection beats patching ten downstream symptoms.'
    },
    {
      num: '02',
      cat: 'archetypes',
      catLabel: 'System Archetypes',
      title: 'Shifting the Burden (Addiction to Quick Patches)',
      example: 'Applause for midnight outage heroes feels vital on Friday while starving the preventive engineering that ends outages.',
      rule: 'Whenever a symptomatic quick fix steals time or attention from the fundamental cure, ring-fence capacity for the real cure immediately.'
    },
    {
      num: '03',
      cat: 'archetypes',
      catLabel: 'System Archetypes',
      title: 'Eroding Goals (Lowering the Bar to Ease Tension)',
      example: 'When a team misses reliability targets twice and simply redefines "normal" downward, quality quietly ratchets lower every quarter.',
      rule: 'Hold your core standard steady while fixing the process—never erase the gap by quietly lowering what "good" means.'
    },
    {
      num: '04',
      cat: 'archetypes',
      catLabel: 'System Archetypes',
      title: 'Escalation Loops (Matching Moves Upward)',
      example: 'Two teams or rivals keep matching each other’s louder alerts, discounts, or scope—draining both while neither gains share.',
      rule: 'Spot mutual escalation early and change the game unilaterally (shift value, speed, or loyalty) instead of pouring fuel into an arms race.'
    },
    {
      num: '05',
      cat: 'archetypes',
      catLabel: 'System Archetypes',
      title: 'Success to the Successful',
      example: 'Giving every visible project and mentor to the same early star compounds their lead while starving equally capable teammates.',
      rule: 'Notice when winning once automatically captures all future resources—rebalance access intentionally if you want a resilient whole.'
    },
    {
      num: '06',
      cat: 'dynamics',
      catLabel: 'Delays & Commons',
      title: 'Count What Is Already in the Pipeline (Beer Game)',
      example: 'In MIT’s Beer Game, a single flat demand bump triggered 400% factory swings because managers forgot orders already in transit.',
      rule: 'Before adjusting any system with a delay, always subtract what is already moving through the pipe—otherwise you will overshoot violently.'
    },
    {
      num: '07',
      cat: 'dynamics',
      catLabel: 'Delays & Commons',
      title: 'Shorten Information Delays Before Buying Capacity',
      example: 'Sharing live retail sales directly with the factory collapsed the bullwhip wave far cheaper than tripling warehouse space.',
      rule: 'When boom-and-bust swings appear, expose live end-user reality across every stage before paying for bigger buffers.'
    },
    {
      num: '08',
      cat: 'dynamics',
      catLabel: 'Delays & Commons',
      title: 'Govern a Shared Commons (Ostrom’s Principles)',
      example: 'Unbounded "quick 15-min syncs" shred everyone’s deep-work calendar until shared no-meeting mornings and 90-day expiry rules restore focus.',
      rule: 'Polite appeals to individual restraint never save a shared pool. Set clear boundaries, visible usage feedback, and automatic expiry rules.'
    },
    {
      num: '09',
      cat: 'dynamics',
      catLabel: 'Delays & Commons',
      title: 'Non-Linear Utilization Cliffs (Why 100% Stalls)',
      example: 'Once a road, server, or calendar crosses ~80% utilization, wait times do not rise gently—they explode vertically.',
      rule: 'Treat 15–20% deliberate slack as core throughput infrastructure, not wasted time—packed systems stall on the tiniest surprise.'
    },
    {
      num: '10',
      cat: 'meadows',
      catLabel: 'Meadows Leverage',
      title: 'Rung 1–2: Numbers & Buffers Are Weakest',
      example: 'Spending millions on 20 extra hospital ER beds got absorbed within six months because afternoon discharge batching stayed unchanged.',
      rule: 'Tweaking budgets, headcount, or storage space rarely changes system behavior for long. If pushing a number failed twice, climb higher.'
    },
    {
      num: '11',
      cat: 'meadows',
      catLabel: 'Meadows Leverage',
      title: 'Rung 4: Information Flows Are Cheap & Electric',
      example: 'Alerting hospital housekeeping the instant a doctor signs discharge cut bed turnaround in half without building a single room.',
      rule: 'Ask who needs a real-time signal one step earlier—adding a missing feedback link is often the cheapest high-leverage move in any system.'
    },
    {
      num: '12',
      cat: 'meadows',
      catLabel: 'Meadows Leverage',
      title: 'Rung 5: Rules & Timing Beat Daily Effort',
      example: 'Moving discharge rounds from 3 PM to 9 AM cleared upstairs beds before afternoon ER arrival peaks even hit.',
      rule: 'Change the order, timing, or default rule of the system once—and let the new rhythm carry the workload every day.'
    },
    {
      num: '13',
      cat: 'meadows',
      catLabel: 'Meadows Leverage',
      title: 'Rung 6: Change the System Aim to Align Every Part',
      example: 'Measuring whole-hospital door-to-home flow—instead of isolated department speed—turned rivals into collaborators.',
      rule: 'Look at what the whole system actually rewards. Shift the shared aim from local busyness to end-to-end finished outcomes.'
    },
    {
      num: '14',
      cat: 'meadows',
      catLabel: 'Meadows Leverage',
      title: 'Dance With the System (Observe Before Pushing)',
      example: 'Donella Meadows’s parting rule: listen to how a system actually behaves over time before forcing a dramatic redesign.',
      rule: 'Watch a system’s real history first, test structural changes small, and stay ready to adjust as loops shift after your push.'
    }
  ];

  const APPLY_SO2_STARTERS = {
    work: [
      {
        label: 'Sales Bonus Redesign (Goodhart Guard)',
        decision: 'Reward account managers with a cash bonus for every new subscription closed',
        door: 'Type 1 · One-Way Door',
        reaction: 'Reps discount heavily and sign poor-fit customers who churn within 60 days',
        gaming: 'Splitting one contract into micro-accounts or overpromising features',
        guardrail: 'Release bonus only when the customer stays active and paid at Day 90',
        premortem: 'Support queues exploded with unhappy low-fit buyers and net retention fell',
        move: 'Pilot a 90-day retention-gated bonus with one pod for one quarter',
        tripwire: 'Pause rollout if 60-day churn climbs past 7% or support tickets jump 20%'
      },
      {
        label: 'Deleting a Legacy Approval Rule (Chesterton)',
        decision: 'Remove the 48-hour legal review before publishing customer case studies',
        door: 'Type 2 · Two-Way Door',
        reaction: 'Marketing ships twice as fast while Legal gets blindsided by NDA breaches',
        gaming: 'Publishing client metrics before securing written email sign-off',
        guardrail: 'Pre-approved 1-page template + client checkbox sign-off required before publish',
        premortem: 'An enterprise client threatened contract termination over an unapproved logo',
        move: 'Lift the 48-hour review only for pre-approved templates with written client opt-in',
        tripwire: 'Reinstate review immediately on any single unapproved client claim'
      }
    ],
    personal: [
      {
        label: '24-Month Relocation Lease (Two-Way Trial)',
        decision: 'Sign a non-refundable 24-month lease in a new city to save 10% on rent',
        door: 'Type 1 · One-Way Door',
        reaction: 'Winter isolation and a longer commute hit while breaking the lease costs 4 months rent',
        gaming: 'Rationalizing away red flags during a sunny weekend visit',
        guardrail: 'Test two full workweeks of real commutes and weekday errands first',
        premortem: 'Locked into fixed rent, I turned down a dream role in another city a year later',
        move: 'Book a furnished 30-day sublet first, then commit long-term only if Tuesdays feel great',
        tripwire: 'Walk away if daily commute exceeds 35 minutes or energy drops after Week 3'
      }
    ]
  };

  const SO2_DOOR_HINTS = {
    'Type 1 · One-Way Door':
      'One-way door: map reactions, add a counter-metric, and test if you can convert it into a small reversible trial first.',
    'Type 2 · Two-Way Door':
      'Two-way door: keep it light—set a clear tripwire and run a fast, small trial instead of over-analyzing for weeks.'
  };

  const APPLY_SYS2_STARTERS = {
    work: [
      {
        label: 'Heroic Firefighting Trap (Shifting the Burden)',
        problem: 'Senior engineers pull midnight outage rescues every month while reliability work slips',
        archetype: 'Shifting the Burden',
        keystone: 'Unprotected sprint intake letting urgent requests cannibalize maintenance',
        delay: '6-week lag between skipped cleanup and customer-facing outages',
        infoflow: 'Weekly side-by-side dashboard of firefighting hours vs. preventive hours',
        lever: 'Rules & Boundaries',
        move: 'Ring-fence 25% of every sprint for reliability and celebrate zero-page weeks',
        slack: 'Reserve 15% unscheduled sprint capacity to absorb surprise bugs cleanly'
      },
      {
        label: 'Shared Calendar Collapse (Commons)',
        problem: 'Everyone’s "quick 15-min sync" shreds the whole team’s deep-work mornings',
        archetype: 'Tragedy of the Commons',
        keystone: 'Open unpriced calendar access with permanent recurring invites',
        delay: '3-week lag before fragmented schedules show up as missed project milestones',
        infoflow: 'Auto-display weekly team meeting hours vs. uninterrupted maker blocks',
        lever: 'Rules & Boundaries',
        move: 'Protect 9 AM–12 PM as team no-meeting maker time and auto-expire recurring invites at 90 days',
        slack: 'Keep Friday afternoons unbooked for catch-up, reflection, and surprise handoffs'
      }
    ],
    personal: [
      {
        label: 'Energy Boom-Bust Cycle (Delay Oscillation)',
        problem: 'Overworking for two weeks then crashing into total exhaustion every month',
        archetype: 'Bullwhip Delay',
        keystone: 'Evening shutdown rule and daily sleep boundary',
        delay: '4-day delay before accumulated sleep debt hits focus and mood',
        infoflow: 'Track 7-day rolling sleep average instead of judging energy on one caffeinated morning',
        lever: 'Information Flow',
        move: 'Set a hard 10:30 PM wind-down alarm and cap deep work at 4 focused hours daily',
        slack: 'Leave Sunday afternoon completely unscheduled so one busy week never snowballs'
      }
    ]
  };

  const SYS2_ARCHETYPE_HINTS = {
    'Shifting the Burden':
      'Shifting the Burden: quick symptomatic patches feel urgent while quietly starving the fundamental capability.',
    'Bullwhip Delay':
      'Bullwhip Delay: reacting too hard inside a lag turns tiny shifts into wild boom-and-bust swings.',
    'Tragedy of the Commons':
      'Tragedy of the Commons: rational individual grabs drain a shared pool until clear boundaries & feedback protect it.',
    'Limits to Growth':
      'Limits to Growth: pushing the old growth engine harder stalls once a hidden constraint caps the system.'
  };

  const APPLY_FP2_STARTERS = {
    work: [
      {
        label: 'SpaceX Falcon 1 (Worked Example)',
        problem: 'Buying a finished rocket to send a payload to Mars costs tens of millions',
        goal: 'Send a payload to Mars for far less than a finished rocket price',
        b1: 'Raw aluminium, titanium, copper & carbon fibre cost ~2% of a rocket',
        t1: 'F',
        b2: 'Rockets must be bought finished from legacy makers and thrown away',
        t2: 'H',
        b3: 'A new company can build a rocket that reaches orbit',
        t3: 'G',
        stdCost: 'Tens of millions',
        minCost: '~2% in raw materials',
        route: 'Buy raw materials and build a reusable rocket in-house',
        stdRight: 'Rockets are hard; legacy makers have decades of practice',
        test: 'Build and launch a small rocket (Falcon 1) before a large one',
        goIf: 'Small rocket reaches orbit reliably',
        dropIf: 'Cannot reach orbit within test budget'
      },
      {
        label: 'Cut a 3-month vendor quote in half',
        problem: 'Hiring an agency to launch our new landing page costs $35,000 and takes 12 weeks',
        goal: 'Put a clear, converting offer in front of 200 target buyers this month',
        b1: 'We already have product screenshots, copy, and a live payment link',
        t1: 'F',
        b2: 'Every launch needs a custom 12-week agency brand sprint first',
        t2: 'H',
        b3: 'Buyers will reject a simple single-page checkout',
        t3: 'G',
        stdCost: '$35,000 / 12 weeks',
        minCost: '$200 / 1 weekend',
        route: 'Ship one focused page with a real checkout button in 48 hours',
        stdRight: 'Polished positioning avoids confusing first-time visitors',
        test: 'Send 50 qualified prospects to the simple page and track paid orders',
        goIf: '3+ paid buyers within 7 days',
        dropIf: '0 paid buyers after 50 visits'
      }
    ],
    personal: [
      {
        label: 'Switch careers without a $40k degree',
        problem: 'Switching into product design seems to require a $40,000 two-year degree',
        goal: 'Get hired into a paid design role within six months',
        b1: 'Hiring managers look at 3 strong real-world case studies first',
        t1: 'F',
        b2: 'Everyone gets a master’s degree before applying',
        t2: 'H',
        b3: 'HR filters out every applicant without a design degree',
        t3: 'G',
        stdCost: '$40,000 / 2 years',
        minCost: '$0 / 6 weeks',
        route: 'Redesign 3 real local business flows and show before/after metrics',
        stdRight: 'Degree programs provide structured critiques and peer networks',
        test: 'Send 10 hiring managers one live redesign and ask for a 15-min review',
        goIf: '3+ positive portfolio calls in 2 weeks',
        dropIf: 'All 10 say a formal degree is mandatory'
      }
    ]
  };

  const APPLY_STARTERS = {
    work: [
      'A 3-hour weekly report nobody reads all of',
      'Paying for a pricey course before checking what hiring managers want',
      'A team routine everyone copies without knowing why'
    ],
    personal: [
      'Losing 10 minutes every morning looking for keys & wallet',
      'Feeling like I have "no time" for a 6-hour/week gym plan',
      'Testing a side-business idea before quitting my job'
    ]
  };

  const FIVE_BREAK_QUESTIONS = [
    {
      short: "How do I know it's true?",
      prompt: 'Have you personally checked or measured this—or are you repeating what someone else once told you?'
    },
    {
      short: 'Where did it come from?',
      prompt: 'Who first set this rule, and does their original reason still apply today?'
    },
    {
      short: 'Who gains if I believe it?',
      prompt: 'Does a seller, institution, or old habit benefit from keeping this belief unquestioned?'
    },
    {
      short: 'What would prove it wrong?',
      prompt: 'What tiny, cheap experiment could test this assumption this week?'
    },
    {
      short: "What if it weren't true?",
      prompt: 'If this rule disappeared tomorrow, what much simpler answer would you try first?'
    }
  ];

  const APPLY_SO_STARTERS = {
    work: [
      'Accepting a promotion with 10 extra hours a week',
      'Cutting prices 20% to beat a competitor this quarter',
      'Rewarding the team purely on how fast tasks close'
    ],
    personal: [
      'Financing a newer car with a 5-year monthly payment',
      'Quitting a frustrating job before lining up the next one',
      'Skipping a close friend’s milestone for a busy work week'
    ]
  };

  const APPLY_SYS_STARTERS = {
    work: [
      {
        label: 'Projects keep piling up waiting on approvals',
        stock: 'Finished shipped projects'
      },
      {
        label: 'Calendar packed to 100% breaks on every surprise',
        stock: 'Protected focus time & slack'
      },
      {
        label: 'One slow handoff step stalls our entire team',
        stock: 'Completed team output per week'
      }
    ],
    personal: [
      {
        label: 'Pay raises disappear into monthly spending',
        stock: 'Monthly savings balance'
      },
      {
        label: 'Skipping a morning habit because setup takes too many steps',
        stock: 'Consistent weekly mornings'
      },
      {
        label: 'Reaching for a quick fix that makes next week harder',
        stock: 'Calm energy & cash buffer'
      }
    ]
  };

  const LEVERAGE_LEVEL_HINTS = {
    Amounts:
      'Amounts get absorbed quickly—can you push at a Habit, Rule, or Aim instead?',
    Habits:
      'Habits change an inflow or outflow steadily once you make starting effortless.',
    Rules:
      'Rules decide once in advance (like an automatic transfer or WIP cap) so willpower is not needed every day.',
    'The aim':
      'The aim is the strongest lever—changing what the whole system tries to achieve reshapes everything beneath it.'
  };

  // =========================================================================
  // Module 4A: Game Theory · Part 1: Foundations (5 Single-Story Stones)
  // =========================================================================

  const GT_SESSIONS = [
    {
      id: 'gt-zero-sum',
      module: 'game-theory',
      step: 1,
      title: 'Stop Fighting Over a Fixed Pie',
      scenario: 'Zero-Sum vs. Growing the Pie',
      domain: 'Work',
      hook: 'Most people haggle over a fixed slice when adding one new variable makes both sides come out ahead.',
      icon: 'scale',
      story:
        'A freelance designer wants $6,000 for a brand refresh; the startup founder has a $4,500 cash cap for Q1. Both assume every dollar one side gains must come straight out of the other side’s pocket.',
      gameLabel: 'Designer vs. Founder · Cash budget ($4,500 cap) vs. Desired rate ($6,000)',
      tool: 'pie',
      pieModes: [
        {
          id: 'fixed',
          label: 'Zero-Sum Tug-of-War',
          pill: 'Fixed $4.5k pie',
          note: 'Zero-sum frame: both sides spend an hour fighting over $1,500—ending either with a walk-away or resentful compromise.'
        },
        {
          id: 'grow',
          label: 'Positive-Sum Trade',
          pill: 'Bigger pie ✓',
          note: 'Positive-sum frame ✓: trade $4,500 Q1 cash + a 2-week focused scope + a guaranteed Q2 phase and public case study. Both sides beat their original target.'
        }
      ],
      layers: [
        {
          label: 'Step 1 · Read the Players & Payoffs',
          prompt: 'What does each player actually value—beyond the single dollar number on the invoice?',
          choices: [
            {
              text: 'The founder protects Q1 cash flow and launch speed; the designer values hourly yield, clear scope, and reliable Q2 work',
              tag: 'Real payoffs',
              correct: true,
              aha: 'Unlike a poker table, real work trades have multiple currencies—timing, scope, risk, and repeat referrals.'
            },
            {
              text: 'Both sides only care about winning the argument so they feel tough',
              tag: 'Ego frame',
              correct: false,
              nudge: 'Look past pride—check each person’s real constraint (Q1 cash vs. designer hours).'
            },
            {
              text: 'Every dollar the founder saves automatically helps the project succeed',
              tag: 'Fixed-pie myth',
              correct: false,
              nudge: 'Squeezing a partner below fair yield usually shrinks quality and speed, hurting both sides.'
            }
          ]
        },
        {
          label: 'Step 2 · Spot the Equilibrium / Trap',
          prompt: 'Why does treating this negotiation like poker lock both sides into a bad outcome?',
          choices: [
            {
              text: 'Because fighting over a single fixed variable hides trades that cost one side little and mean a lot to the other',
              tag: 'Zero-sum trap',
              correct: true,
              aha: 'A poker table is zero-sum. A job, trade, or partnership is almost never zero-sum unless you shrink it to one number.'
            },
            {
              text: 'Because founders are never willing to pay full price for good work',
              tag: 'Mind reading',
              correct: false,
              nudge: 'The founder has a real Q1 cash cap—not necessarily a refusal to create value together.'
            },
            {
              text: 'Because the designer asked too early in the quarter',
              tag: 'Timing guess',
              correct: false,
              nudge: 'Timing matters only when you bring it onto the table as a tradeable variable!'
            }
          ]
        },
        {
          label: 'Step 3 · Change the Game',
          prompt: 'How do you widen the board so both sides come out ahead?',
          choices: [
            {
              text: 'Cut your price to $4,500 for the exact same giant scope and hope they refer friends later',
              tag: 'One-sided concession',
              correct: false,
              nudge: 'Cutting your price while keeping full scope just hands away your slice inside the same fixed pie.'
            },
            {
              text: 'Match the $4,500 Q1 cash cap with a tighter launch-ready scope, plus a pre-booked Q2 phase and testimonial',
              tag: 'Grow the pie ✓',
              correct: true,
              aha: 'When you add scope, timing, and repeat work to the board, both sides beat their original walk-away deal.'
            },
            {
              text: 'Refuse to budge a single cent from $6,000 and end the call immediately',
              tag: 'Deadlock',
              correct: false,
              nudge: 'Walking away before checking for non-zero-sum trades leaves value sitting untouched on the table.'
            }
          ]
        }
      ],
      gameInsight:
        'A poker table is zero-sum. Most deals, jobs, and friendships are positive-sum—add a second variable before splitting the first.',
      moves: [
        {
          id: 'a',
          title: 'Split the difference at $5,250 and ask both sides to swallow the discomfort',
          sub: 'Stays trapped inside a one-variable tug-of-war.',
          correct: false,
          feedback: 'Splitting the difference still breaks the founder’s Q1 cap and underpays the designer’s full scope.'
        },
        {
          id: 'b',
          title: 'Reframe into a multi-variable trade: $4,500 for a lean Q1 launch kit plus a pre-agreed Q2 expansion phase',
          sub: 'Respects both players’ real constraints and makes the total pie larger.',
          correct: true
        },
        {
          id: 'c',
          title: 'Threaten to raise your rate next week unless they sign at $6,000 today',
          sub: 'Adds pressure without solving their actual cash constraint.',
          correct: false,
          feedback: 'Hardball tactics inside a fixed-pie frame usually trigger a defensive walk-away.'
        }
      ],
      takeaway:
        'Poker is zero-sum; almost everything else in life is not. Before fighting over a fixed slice, add one new variable that makes the pie bigger.'
    },
    {
      id: 'gt-nash-concert',
      module: 'game-theory',
      step: 2,
      title: 'Trapped in a Bad Equilibrium',
      scenario: 'Nash Equilibrium — Standing at the Concert',
      domain: 'Personal',
      hook: 'At a concert one person stands, then everyone stands—nobody sees better, yet nobody can sit down alone.',
      icon: 'target',
      story:
        'Halfway through an outdoor concert, the front row stands up to see better. Within ten seconds the entire crowd is standing. Everyone’s feet hurt, nobody sees better than when everyone sat, yet sitting down alone leaves you staring at backs.',
      gameLabel: 'Crowd at a concert (or team answering 9pm Slack) · Sit vs. Stand',
      tool: 'matrix',
      matrixCells: [
        {
          id: 'both-sit',
          tag: 'Best for Everyone',
          title: 'Everyone Sits',
          payoff: 'You: +4 · Crowd: +4',
          kind: 'optimal',
          note: 'Best shared outcome ✓: clear view for everyone with comfortable seats—yet unstable the moment one row stands.'
        },
        {
          id: 'you-stand',
          tag: 'First-Mover Temptation',
          title: 'You Stand / Crowd Sits',
          payoff: 'You: +5 · Crowd: -1',
          kind: 'normal',
          note: 'Individual temptation: standing first gives you an unobstructed view—which triggers the row behind you to stand too.'
        },
        {
          id: 'you-sit',
          tag: 'Sucker’s Payoff',
          title: 'You Sit / Crowd Stands',
          payoff: 'You: -3 · Crowd: +1',
          kind: 'normal',
          note: 'Why you cannot fix a Nash trap solo: sitting down while everyone else stands leaves you seeing zero stage.'
        },
        {
          id: 'both-stand',
          tag: 'Nash Equilibrium Trap',
          title: 'Everyone Stands',
          payoff: 'You: +1 · Crowd: +1',
          kind: 'nash',
          note: 'Nash Equilibrium locked: everyone is worse off than sitting (+1 vs. +4), yet nobody can improve by changing only their own choice.'
        }
      ],
      layers: [
        {
          label: 'Step 1 · Read the Players & Payoffs',
          prompt: 'Why did everyone end up standing even though almost nobody prefers standing for two hours?',
          choices: [
            {
              text: 'Once the row ahead stands, standing becomes each person’s best solo response just to see the stage',
              tag: 'Best solo response',
              correct: true,
              aha: 'A Nash equilibrium does not require villains—only rational people responding individually to what others just did.'
            },
            {
              text: 'Concertgoers secretly prefer tired legs over comfortable seats',
              tag: 'Wrong motive',
              correct: false,
              nudge: 'Almost everyone prefers sitting with a clear view—standing only beats sitting once the people ahead stand.'
            },
            {
              text: 'People forgot they had chairs behind them',
              tag: 'Surface guess',
              correct: false,
              nudge: 'They know the chairs are there—sitting alone simply gives them a view of someone’s jacket.'
            }
          ]
        },
        {
          label: 'Step 2 · Spot the Equilibrium / Trap',
          prompt: 'What makes "everyone standing" (or a whole team answering 9pm Slack messages) a true Nash Equilibrium?',
          choices: [
            {
              text: 'No single person can do better by switching alone—so everyone stays stuck in the worse square',
              tag: 'Nash Equilibrium',
              correct: true,
              aha: 'That is John Nash’s insight: an outcome can be completely stable even when every single player wishes they were in a better square.'
            },
            {
              text: 'Every person is earning the highest payoff possible',
              tag: 'Common myth',
              correct: false,
              nudge: 'Nash equilibrium means nobody gains by moving *alone*—not that the group outcome is optimal!'
            },
            {
              text: 'One louder speech from the back row will instantly make everyone sit',
              tag: 'Unilateral wish',
              correct: false,
              nudge: 'Without a coordinated reset, nobody wants to be the first to sit while the row ahead stays up.'
            }
          ]
        },
        {
          label: 'Step 3 · Change the Game',
          prompt: 'How do you actually escape a bad Nash Equilibrium (like a concert stand-up or 9pm team Slack)?',
          choices: [
            {
              text: 'Quietly sit down by yourself and hope 5,000 strangers notice and follow',
              tag: 'Unilateral sacrifice',
              correct: false,
              nudge: 'Unilateral moves inside a Nash trap only punish the mover without shifting the room.'
            },
            {
              text: 'Use a shared signal or rule that shifts everyone at once (usher/stage cue, or team-wide scheduled-send after 6pm)',
              tag: 'Coordinated shift ✓',
              correct: true,
              aha: 'You escape a bad Nash equilibrium by coordinating a simultaneous rule—so sitting down stops costing anyone their view.'
            },
            {
              text: 'Stand on your chair so you can see above the standing crowd',
              tag: 'Arms race',
              correct: false,
              nudge: 'Escalating just moves the exact same trap one rung higher!'
            }
          ]
        }
      ],
      gameInsight:
        'In a Nash trap, nobody can improve by changing alone. Stop blaming individuals—introduce a shared rule that lets everyone sit back down together.',
      moves: [
        {
          id: 'a',
          title: 'Silently mute work chat after 6pm without telling anyone while teammates keep replying at 9pm',
          sub: 'Unilateral move inside an unchanged Nash norm.',
          correct: false,
          feedback: 'Going solo without resetting the team norm often looks like dropping the ball while others stay standing.'
        },
        {
          id: 'b',
          title: 'Agree on a shared team rule—default scheduled-send for 9 AM and emergencies by phone—so everyone sits down together',
          sub: 'Coordinates everyone back to the +4/+4 square simultaneously.',
          correct: true
        },
        {
          id: 'c',
          title: 'Send an angry rant blaming teammates for being workaholics',
          sub: 'Blames players instead of the payoff matrix trapping them.',
          correct: false,
          feedback: 'People reply at 9pm because nobody wants to look slower than the row in front of them—reset the shared norm.'
        }
      ],
      takeaway:
        'A Nash Equilibrium is a stalemate where nobody can do better by moving alone. Escape bad norms with a shared rule that shifts everyone at once.'
    },
    {
      id: 'gt-repeated-cafe',
      module: 'game-theory',
      step: 3,
      title: 'Play for Tomorrow’s Visits',
      scenario: 'Repeated Games — Tourist Trap vs. Corner Bistro',
      domain: 'Personal',
      hook: 'A tourist-trap café can serve stale food because you will never return; a neighborhood bistro lives on seeing you next week.',
      icon: 'clock',
      story:
        'Right beside a famous monument, a bustling café serves overpriced, lukewarm pasta—and stays packed every afternoon. Three blocks away, a tiny neighborhood bistro serves fresh handmade pasta at half the price and remembers your name.',
      gameLabel: 'One-shot stranger transaction vs. Long-term repeated relationship',
      tool: 'horizon',
      horizonStops: [
        {
          id: 'once',
          label: '1 Visit',
          sub: 'One-shot game',
          note: 'One-shot payoff: cutting corners saves $8 today and costs $0 tomorrow because you are flying home on Sunday.'
        },
        {
          id: 'few',
          label: '5 Visits',
          sub: 'Short repeat',
          note: 'Short horizon: honesty holds early, though endgame temptations creep in if both sides know the final visit is next week.'
        },
        {
          id: 'many',
          label: '50+ Visits',
          sub: 'Repeated game ✓',
          note: 'Long shadow of the future ✓: cheating you once for $8 destroys $1,500 of future Friday dinners—honesty becomes the most profitable move.'
        }
      ],
      layers: [
        {
          label: 'Step 1 · Read the Players & Payoffs',
          prompt: 'Why is the food consistently better three blocks away from the monument?',
          choices: [
            {
              text: 'The neighborhood bistro expects to see the same diners again every week, so cheating once loses years of future meals',
              tag: 'Repeated horizon',
              correct: true,
              aha: 'Character matters—and so does whether the other side expects to deal with you next Tuesday.'
            },
            {
              text: 'Chefs near monuments simply forgot how to boil pasta',
              tag: 'Skill guess',
              correct: false,
              nudge: 'They know how to cook—the tourist traffic simply removes the financial penalty for disappointing you.'
            },
            {
              text: 'Rent near monuments makes fresh ingredients illegal to buy',
              tag: 'False constraint',
              correct: false,
              nudge: 'High rent pressures margins, and zero repeat customers lets low quality survive anyway.'
            }
          ]
        },
        {
          label: 'Step 2 · Spot the Equilibrium / Trap',
          prompt: 'Where do one-shot traps quietly ambush you in real life (hiring contractors, buying used cars, freelancing)?',
          choices: [
            {
              text: 'Whenever the other side knows this is a one-time deal with no reputation trail or repeat business',
              tag: 'One-shot risk',
              correct: true,
              aha: 'In a one-shot game with no future rounds, short-term corner-cutting faces almost zero consequence.'
            },
            {
              text: 'Only when dealing with very small dollar amounts',
              tag: 'Wrong scale',
              correct: false,
              nudge: 'Big one-shot purchases—like a roof repair or used car—carry the sharpest one-shot incentive risk.'
            },
            {
              text: 'Whenever two people have worked together happily for five years',
              tag: 'Opposite case',
              correct: false,
              nudge: 'Long shared history creates strong repeat-game trust—the opposite of a one-shot trap.'
            }
          ]
        },
        {
          label: 'Step 3 · Change the Game',
          prompt: 'How do you turn a risky one-shot deal (like hiring a contractor) into a safer repeated game?',
          choices: [
            {
              text: 'Pay 100% upfront in cash to show you are trusting and hope they reciprocate',
              tag: 'Removes repeat lever',
              correct: false,
              nudge: 'Paying 100% upfront eliminates every future round—turning a staged project into a pure one-shot game.'
            },
            {
              text: 'Hire someone rooted in your local referral network and split the job into milestone payments with a follow-on project in view',
              tag: 'Build shadow of future ✓',
              correct: true,
              aha: 'Shared community reputation + staged milestones create a "shadow of the future" that aligns both sides.'
            },
            {
              text: 'Write a 40-page angry email before they even start',
              tag: 'Hostile open',
              correct: false,
              nudge: 'Hostility does not change the repeat horizon—clear milestones and local reputation do.'
            }
          ]
        }
      ],
      gameInsight:
        'How people treat you depends heavily on whether they expect to see you again. Turn risky one-shot deals into repeated games with milestones and shared reputation.',
      moves: [
        {
          id: 'a',
          title: 'Pick the cheapest out-of-town contractor with zero local referrals and pay the full invoice on Day 1',
          sub: 'Maximizes one-shot corner-cutting risk.',
          correct: false,
          feedback: 'No local reputation + full upfront payment removes every incentive for great follow-through.'
        },
        {
          id: 'b',
          title: 'Pick a contractor referred by neighbors and tie payments to three visible milestones—turning a one-shot job into a repeated reputation game',
          sub: 'Creates a clear shadow of the future so great work pays off for both sides.',
          correct: true
        },
        {
          id: 'c',
          title: 'Assume every stranger is dishonest and refuse to hire anyone',
          sub: 'Avoids the game instead of structuring it safely.',
          correct: false,
          feedback: 'You do not need cynicism—just simple repeat-game structure like referrals and milestone releases.'
        }
      ],
      takeaway:
        'People treat you differently when they expect to see you again. Never trust a big stake to a one-shot stranger—add repeat milestones or shared reputation.'
    },
    {
      id: 'gt-tit-for-tat',
      module: 'game-theory',
      step: 4,
      title: 'Kind First, Firm, and Forgiving',
      scenario: 'Tit for Tat — Axelrod’s Repeated Tournament',
      domain: 'Work',
      hook: 'In repeated tournaments, a four-line rule beat every complex scheme: start kind, mirror betrayal once, and forgive immediately.',
      icon: 'bolt',
      story:
        'In Robert Axelrod’s famous repeated-game tournaments, game theorists submitted intricate strategies designed to outsmart rivals. The shock winner was the simplest rule in the room: Tit for Tat—cooperate on Move 1, then copy whatever the other player did last round.',
      gameLabel: 'Repeated collaboration with a partner who slips once · Which strategy wins?',
      tool: 'tft',
      tftStrategies: [
        {
          id: 'doormat',
          tag: 'Too Soft',
          title: 'Always Cooperate',
          note: 'Gets exploited relentlessly by aggressive players—kindness without boundaries invites repeat free-riding.'
        },
        {
          id: 'shark',
          tag: 'Short-Sighted',
          title: 'Always Defect',
          note: 'Wins Round 1 against naive players, then gets locked into mutual retaliation and finishes near the bottom overall.'
        },
        {
          id: 'grudger',
          tag: 'Never Forgives',
          title: 'Permanent Grudge',
          note: 'One accidental misunderstanding triggers forever war—wiping out years of valuable future cooperation.'
        },
        {
          id: 'tft',
          tag: 'Tournament Winner ✓',
          title: 'Tit for Tat (+ Forgiveness)',
          note: 'Winner ✓: starts generous, responds immediately so nobody exploits you, and forgives the instant they return to fair play.'
        }
      ],
      layers: [
        {
          label: 'Step 1 · Read the Players & Payoffs',
          prompt: 'A reliable partner misses one key handoff without warning. What happens if you silently absorb it every time?',
          choices: [
            {
              text: 'You teach them that slipping on your deliverables carries zero cost—inviting repeat delays',
              tag: 'Doormat risk',
              correct: true,
              aha: 'Tit for Tat is kind first, never a doormat—clear, immediate feedback protects long-term trust.'
            },
            {
              text: 'They will automatically notice your silent sacrifice and never slip again',
              tag: 'Unspoken hope',
              correct: false,
              nudge: 'Busy partners often mistake silent absorption for "that deadline was not actually firm."'
            },
            {
              text: 'It proves they are permanently untrustworthy and must be fired today',
              tag: 'Grudge trap',
              correct: false,
              nudge: 'One slip could be a genuine mistake—permanent retaliation destroys a great multi-year partnership.'
            }
          ]
        },
        {
          label: 'Step 2 · Spot the Equilibrium / Trap',
          prompt: 'Why did Tit for Tat beat far cleverer, sneakier strategies across hundreds of repeated rounds?',
          choices: [
            {
              text: 'It combined four traits: nice (never cheats first), retaliatory (never a pushover), forgiving (restores peace fast), and clear (easy to read)',
              tag: '4 winning traits',
              correct: true,
              aha: 'Clarity is half the secret—when partners can predict your fairness and your boundary, cooperating with you is their best move.'
            },
            {
              text: 'Because it secretly tricked opponents on the final round',
              tag: 'Wrong strategy',
              correct: false,
              nudge: 'Tit for Tat never initiates betrayal—it wins by attracting huge mutual cooperation scores.'
            },
            {
              text: 'Because it forgave nothing once crossed',
              tag: 'Grudger mistake',
              correct: false,
              nudge: 'Refusing to forgive locks both sides into mutual punishment; fast forgiveness is what restores high payoffs.'
            }
          ]
        },
        {
          label: 'Step 3 · Change the Game',
          prompt: 'How do you apply Tit for Tat with a tiny dash of generosity when a partner misses one milestone?',
          choices: [
            {
              text: 'Say nothing now, simmer for three months, then blow up during contract renewal',
              tag: 'Delayed grudge',
              correct: false,
              nudge: 'Delayed explosions look unpredictable and kill trust instead of correcting the behavior early.'
            },
            {
              text: 'Flag the miss immediately and pause the next discretionary perk until they deliver—then return to full warmth the moment they do',
              tag: 'Kind, firm, forgiving ✓',
              correct: true,
              aha: 'Immediate proportionality + instant reset on good faith keeps partners sharp without starting a cold war.'
            },
            {
              text: 'Cut off the partner permanently on the very first slip',
              tag: 'No forgiveness',
              correct: false,
              nudge: 'In noisy real life, zero forgiveness turns small mistakes into endless feuds (Generous Tit for Tat handles noise cleanly).'
            }
          ]
        }
      ],
      gameInsight:
        'Start generous, answer breaches promptly and proportionally, and forgive the second fair play resumes—clarity beats cleverness in repeated games.',
      moves: [
        {
          id: 'a',
          title: 'Quietly cover their missed work yourself for three weeks so nobody feels awkward',
          sub: 'Plays Always Cooperate—trains the partner to slip again.',
          correct: false,
          feedback: 'Absorbing misses silently rewards unreliability and builds hidden resentment.'
        },
        {
          id: 'b',
          title: 'Address the miss right away, hold the next phase sign-off until it lands, and reset to full collaboration the moment they deliver',
          sub: 'Clear, firm, and instantly forgiving—textbook Tit for Tat.',
          correct: true
        },
        {
          id: 'c',
          title: 'Retaliate by missing your next two deliverables on purpose to teach them a lesson',
          sub: 'Escalates into a destructive retaliation spiral.',
          correct: false,
          feedback: 'Proportional boundaries restore cooperation; spiteful escalation locks both sides into mutual loss.'
        }
      ],
      takeaway:
        'In repeated relationships, be kind on Move 1, answer breaches promptly and cleanly, and forgive the moment cooperation returns.'
    },
    {
      id: 'gt-stag-hunt',
      module: 'game-theory',
      step: 5,
      title: 'Solve the Trust Leap Together',
      scenario: 'Stag Hunt — Two Friends Co-Founding a Company',
      domain: 'Work',
      hook: 'Two friends could build something huge together—yet both stay in safe jobs because neither wants to jump first and look back alone.',
      icon: 'compass',
      story:
        'Two talented engineers talk every Saturday about launching a product together. Together they can catch the "stag" (a thriving business). Alone, each can only catch a "hare" (keeping a comfortable corporate job). Neither doubts the prize—each only doubts whether the other will truly leap.',
      gameLabel: 'Co-Founding Leap · Hunt the Stag together vs. Stay safe with the Hare',
      tool: 'stag',
      stagRungs: [
        {
          id: 'talk',
          num: '1',
          label: 'Saturday Talk',
          title: 'Warm words, zero commitment',
          note: 'Pure Stag Hunt paralysis: both want the stag, yet neither dares quit their safe job on vague verbal enthusiasm.'
        },
        {
          id: 'milestone',
          num: '2',
          label: 'Joint Build',
          title: 'Ship a weekend prototype together',
          note: 'Stronger signal: real nights-and-weekends code proves work ethic before anyone risks a paycheck.'
        },
        {
          id: 'escrow',
          num: '3',
          label: 'Shared Stake',
          title: 'Split seed cash & incorporate 50/50',
          note: 'Mutual skin in the game: both put real money and signed vesting on the table before notice day.'
        },
        {
          id: 'leap',
          num: '4',
          label: 'Same-Day Leap',
          title: 'Simultaneous resignation on the trigger ✓',
          note: 'Stag Hunt solved ✓: pre-agreed revenue/funding trigger + same-day leap removes first-mover fear completely.'
        }
      ],
      layers: [
        {
          label: 'Step 1 · Read the Players & Payoffs',
          prompt: 'How is a Stag Hunt fundamentally different from a cutthroat conflict?',
          choices: [
            {
              text: 'Both players genuinely want the exact same big win—the only barrier is mutual trust that the other will show up',
              tag: 'Coordination game',
              correct: true,
              aha: 'In a Stag Hunt, nobody gains by betraying you! They only retreat to the safe Hare if they fear *you* might hesitate.'
            },
            {
              text: 'One co-founder wins only if the other co-founder fails',
              tag: 'Zero-sum confusion',
              correct: false,
              nudge: 'Co-founders share the stag—this is a trust-and-coordination game, not zero-sum.'
            },
            {
              text: 'The safe job actually pays more than catching the stag together',
              tag: 'Wrong payoff',
              correct: false,
              nudge: 'Both agree the stag is far better—the safe hare only wins when trust is missing.'
            }
          ]
        },
        {
          label: 'Step 2 · Spot the Equilibrium / Trap',
          prompt: 'Why do so many great partnerships stay stuck hunting hares forever?',
          choices: [
            {
              text: 'Because "both stay safe" is ALSO a stable Nash Equilibrium—if you doubt your partner will quit, staying put is rational',
              tag: 'Two equilibria',
              correct: true,
              aha: 'Stag Hunts have TWO equilibria: both catch the stag (+10/+10), or both play it safe (+3/+3). Doubt pulls you to the lower one.'
            },
            {
              text: 'Because starting a business is impossible for two engineers',
              tag: 'False limit',
              correct: false,
              nudge: 'Skill is not the block—uncoordinated asymmetric risk is.'
            },
            {
              text: 'Because talking more enthusiastically over coffee removes all risk',
              tag: 'Cheap talk',
              correct: false,
              nudge: 'Excited talk costs nothing; only visible, simultaneous commitments resolve Stag Hunt doubt.'
            }
          ]
        },
        {
          label: 'Step 3 · Change the Game',
          prompt: 'What reliably moves a Stag Hunt from "both play safe" to "both catch the stag"?',
          choices: [
            {
              text: 'Quit your job secretly on Monday to pressure your friend into following',
              tag: 'Unilateral gamble',
              correct: false,
              nudge: 'Unilateral leaps create maximum vulnerability—if they hesitate, you are stranded hunting a stag alone.'
            },
            {
              text: 'Build a small simultaneous ladder: ship 1 paying pilot on weekends, split incorporation costs, and trigger same-day notice at $X milestone',
              tag: 'Simultaneous ladder ✓',
              correct: true,
              aha: 'Small simultaneous commitments build common knowledge—both sides see the other showing up before the big leap.'
            },
            {
              text: 'Keep meeting for Saturday coffee for another two years until it "feels right"',
              tag: 'Permanent Hare',
              correct: false,
              nudge: 'Without concrete simultaneous steps, Stag Hunts stay stuck in safe talk indefinitely.'
            }
          ]
        }
      ],
      gameInsight:
        'Stag Hunts fail on coordination, not greed. Break one terrifying leap into small simultaneous commitments so neither partner moves alone.',
      moves: [
        {
          id: 'a',
          title: 'Give your two weeks’ notice tomorrow without telling your friend until Friday so you look fearless',
          sub: 'Takes 100% unilateral risk while leaving your partner uncoordinated.',
          correct: false,
          feedback: 'If your friend panics or needs 3 more months of savings, you just hunted the stag alone.'
        },
        {
          id: 'b',
          title: 'Set a 6-week simultaneous sprint: both ship the MVP, split setup costs 50/50, and agree to resign the same day once 3 pilot customers pay',
          sub: 'Turns a scary blind jump into visible, mutual Stag Hunt coordination.',
          correct: true
        },
        {
          id: 'c',
          title: 'Drop the idea forever because neither of you quit last month',
          sub: 'Accepts the low-trust Hare equilibrium unnecessarily.',
          correct: false,
          feedback: 'Hesitation in a Stag Hunt is normal—fix the coordination mechanism before giving up on the stag.'
        }
      ],
      takeaway:
        'In a Stag Hunt, everyone wants the big win—nobody wants to jump alone. Use small simultaneous commitments to make the leap safe for both sides.'
    }
  ];

  // =========================================================================
  // Module 4B: Game Theory · Part 2: Mastery (5 Single-Story Stones)
  // =========================================================================

  const GT2_SESSIONS = [
    {
      id: 'gt2-signalling',
      module: 'game-theory-part-2',
      step: 1,
      title: 'Trust Costly Signals, Not Cheap Talk',
      scenario: 'Signalling — The 10-Year Warranty vs. "Built to Last"',
      domain: 'Work',
      hook: 'Anyone can print "premium quality" on a box. Only a maker who truly trusts the product can afford a 10-year replacement guarantee.',
      icon: 'shield',
      story:
        'Two luggage brands sell nearly identical carry-on bags online for $320. Brand A fills its page with glowing adjectives ("aircraft-grade, built for life"). Brand B writes three plain sentences and offers a no-questions-asked 10-year repair-or-replace warranty.',
      gameLabel: 'Hidden quality problem · How a great maker proves what a faker cannot copy',
      tool: 'signal',
      signalItems: [
        {
          id: 'adjectives',
          text: 'Writing "We are passionate, world-class perfectionists" on a homepage',
          correct: 'cheap',
          note: 'Cheap talk: a low-quality copycat can paste the exact same sentence in five seconds for $0.'
        },
        {
          id: 'warranty',
          text: 'Offering a 10-year no-questions-asked replacement warranty',
          correct: 'costly',
          note: 'Costly signal ✓: a shoddy maker would go bankrupt honoring replacements, so only real durability can afford it.'
        },
        {
          id: 'trial',
          text: 'Completing a paid 4-hour real work sample before a senior hire',
          correct: 'costly',
          note: 'Costly signal ✓: hard to fake under real constraints—much stronger than a polished buzzword resume.'
        },
        {
          id: 'promise',
          text: 'Saying "Trust me, I will definitely deliver on time" with zero skin in the game',
          correct: 'cheap',
          note: 'Cheap talk: costs zero to say whether you plan to keep it or not.'
        }
      ],
      layers: [
        {
          label: 'Step 1 · Read the Players & Payoffs',
          prompt: 'Why does Brand B’s plain 10-year warranty persuade buyers far more than Brand A’s glowing prose?',
          choices: [
            {
              text: 'Because honoring a 10-year warranty would bankrupt a cheap bag maker—making the signal too costly for fakers to imitate',
              tag: 'Costly signal',
              correct: true,
              aha: 'Just like a peacock’s heavy tail or a hard four-year degree, a signal works only when faking it costs more than it is worth.'
            },
            {
              text: 'Because buyers always prefer shorter product descriptions',
              tag: 'Surface style',
              correct: false,
              nudge: 'Brevity helps, yet the real proof is the financial penalty Brand B absorbs if its bags break.'
            },
            {
              text: 'Because Brand A forgot to use bold fonts on its adjectives',
              tag: 'Cosmetic guess',
              correct: false,
              nudge: 'Louder cheap talk is still cheap talk—anyone can bold a slogan for free.'
            }
          ]
        },
        {
          label: 'Step 2 · Spot the Equilibrium / Trap',
          prompt: 'What happens in hiring, sales, or dating whenever everyone relies only on cheap signals?',
          choices: [
            {
              text: 'Low-quality players flood the exact same buzzwords until nobody believes words at all',
              tag: 'Pooling collapse',
              correct: true,
              aha: 'Cheap signals get ignored because everyone sends them—creating a noisy fog where real quality cannot stand out.'
            },
            {
              text: 'People naturally stop exaggerating to keep things fair',
              tag: 'Wishful thinking',
              correct: false,
              nudge: 'When exaggeration is free and occasionally rewarded, fakers always copy the script.'
            },
            {
              text: 'Expensive warranties become useless too',
              tag: 'Wrong takeaway',
              correct: false,
              nudge: 'The noisier cheap talk gets, the MORE valuable a clean costly signal becomes.'
            }
          ]
        },
        {
          label: 'Step 3 · Change the Game',
          prompt: 'You have real skill (or a great product) and want to stand out without hype. What is the Game Theory move?',
          choices: [
            {
              text: 'Add three more superlatives ("revolutionary, unmatched, world-class") to your pitch deck',
              tag: 'More cheap talk',
              correct: false,
              nudge: 'More adjectives cost $0 to write—buyers discount them immediately.'
            },
            {
              text: 'Send one asymmetric costly signal: a clear guarantee, a live verifiable work sample, or a small paid pilot that only real quality can pass',
              tag: 'Asymmetric signal ✓',
              correct: true,
              aha: 'A great signal is cheap for you (because you are actually good) and prohibitively expensive for a bluffer to copy.'
            },
            {
              text: 'Cut your price in half so nobody expects much',
              tag: 'Wrong signal',
              correct: false,
              nudge: 'Slashing your price often signals low quality rather than proving hidden strength.'
            }
          ]
        }
      ],
      gameInsight:
        'Cheap signals get ignored because anyone can send them. Prove hidden quality with one concrete action a bluffer could never afford to copy.',
      moves: [
        {
          id: 'a',
          title: 'Send a longer cover letter promising you are a "detail-oriented self-starter who loves hard work"',
          sub: 'Zero-cost claim every applicant writes.',
          correct: false,
          feedback: 'Hiring managers see those exact words 200 times a week—they carry zero separating power.'
        },
        {
          id: 'b',
          title: 'Attach a crisp 1-page tear-down fixing a real bug on their product—a signal effortless for true skill and painful to fake',
          sub: 'Separates you instantly via asymmetric proof of work.',
          correct: true
        },
        {
          id: 'c',
          title: 'Wait silently for people to discover your hidden quality on their own',
          sub: 'Leaves hidden quality invisible in a noisy market.',
          correct: false,
          feedback: 'When quality cannot be seen directly, you still need a clean, credible signal to surface it.'
        }
      ],
      takeaway:
        'When quality cannot be seen directly, prove it with an action too costly for a faker to copy. Cheap signals get ignored because anyone can send them.'
    },
    {
      id: 'gt2-burning-boats',
      module: 'game-theory-part-2',
      step: 2,
      title: 'Remove Your Own Retreat',
      scenario: 'Burning the Boats — Credible Commitment',
      domain: 'Personal',
      hook: 'A threat or promise only moves people—including your future self—when they see you cannot quietly back out.',
      icon: 'bolt',
      story:
        'An army lands on a hostile shore and burns its own ships. Suddenly the opposing general knows they will not retreat—and every soldier knows there is only one direction forward. On a smaller scale, people lock in tough goals by putting real reputation or non-refundable stakes on the line.',
      gameLabel: 'Future-self & counterparty credibility · Keep an easy exit vs. Burn the boats',
      tool: 'commit',
      commitLevels: [
        {
          id: 'wish',
          num: '1',
          label: 'Private Wish',
          title: 'Tell only yourself on Sunday night',
          note: 'Zero exit cost: when Tuesday gets busy, backing out is invisible and effortless.'
        },
        {
          id: 'soft',
          num: '2',
          label: 'Soft Promise',
          title: 'Say "I’ll try to ship this soon"',
          note: 'Weak credibility: both your audience and your future self hear the built-in escape hatch.'
        },
        {
          id: 'public',
          num: '3',
          label: 'Public Date',
          title: 'Announce a live demo date to 20 peers',
          note: 'Reputation stake: backing out now carries visible social cost—raising follow-through dramatically.'
        },
        {
          id: 'burned',
          num: '4',
          label: 'Burned Boat',
          title: 'Non-refundable venue / escrow / pre-sold tickets ✓',
          note: 'Credible commitment ✓: removing your retreat convinces everyone (and yourself) that the move is real.'
        }
      ],
      layers: [
        {
          label: 'Step 1 · Read the Players & Payoffs',
          prompt: 'Why can having *fewer* options sometimes make your strategic position dramatically *stronger*?',
          choices: [
            {
              text: 'Because visibly removing your exit proves you will not fold—shifting what the other side (or your future self) expects',
              tag: 'Credible commitment',
              correct: true,
              aha: 'Thomas Schelling won the Nobel Prize for this paradox: visibly tying your own hands can change everyone else’s best response.'
            },
            {
              text: 'Because having fewer choices always saves money',
              tag: 'Cost confusion',
              correct: false,
              nudge: 'Burning boats actually destroys a fallback asset—its power comes purely from credibility.'
            },
            {
              text: 'Because bluffing loudly works just as well without real stakes',
              tag: 'Empty threat',
              correct: false,
              nudge: 'Experienced players test empty bluffs; commitment works only when backing down genuinely hurts you.'
            }
          ]
        },
        {
          label: 'Step 2 · Spot the Equilibrium / Trap',
          prompt: 'When is "burning the boats" a dangerous mistake instead of a smart strategy?',
          choices: [
            {
              text: 'When you commit irreversibly to an untested guess before verifying reality—or when the other side cannot even see your boats burning',
              tag: 'Blind commitment trap',
              correct: true,
              aha: 'Two rules for burning boats: first verify the direction is real, and make sure the stake is visible to the exact player it needs to move.'
            },
            {
              text: 'Whenever you announce a concrete launch date to a small accountability group',
              tag: 'Healthy stake',
              correct: false,
              nudge: 'Small, reversible-risk reputation stakes are the safest everyday version of commitment.'
            },
            {
              text: 'Never—removing exit doors is always the bravest choice',
              tag: 'Reckless rule',
              correct: false,
              nudge: 'Combine this with Second-Order Type 1 doors: burn boats on disciplined execution, not blind bets!'
            }
          ]
        },
        {
          label: 'Step 3 · Change the Game',
          prompt: 'You have postponed launching a newsletter or marathon plan for six months. What is the clean commitment move?',
          choices: [
            {
              text: 'Buy a nicer notebook and promise yourself quietly to start next Monday',
              tag: 'Easy exit',
              correct: false,
              nudge: 'Private promises leave the retreat boat tied cleanly to the dock.'
            },
            {
              text: 'Book a non-refundable race entry (or invite 15 real readers to Issue #1 this Friday at 9 AM) so backing out costs real pride',
              tag: 'Clean burned boat ✓',
              correct: true,
              aha: 'A small, visible commitment device defeats procrastination without risking catastrophic ruin.'
            },
            {
              text: 'Quit your day job immediately before writing a single draft',
              tag: 'Reckless burn',
              correct: false,
              nudge: 'Match the size of the burned boat to the goal—burn excuses, not your entire safety net.'
            }
          ]
        }
      ],
      gameInsight:
        'Removing your own escape hatch makes promises believable to others and binding on your future self—just verify the goal before you light the match.',
      moves: [
        {
          id: 'a',
          title: 'Keep your project completely secret until it feels 100% perfect so nobody can judge you',
          sub: 'Preserves infinite quiet excuses to stall.',
          correct: false,
          feedback: 'Zero visibility means zero commitment cost when Tuesday gets busy.'
        },
        {
          id: 'b',
          title: 'Put a crisp public stake on the calendar—invite 15 early readers for Friday’s Issue #1—so shipping beats backing out',
          sub: 'Uses visible reputation as a clean, proportional commitment device.',
          correct: true
        },
        {
          id: 'c',
          title: 'Threaten publicly to donate your entire life savings if you miss one day',
          sub: 'Wildly disproportional irreversible stake.',
          correct: false,
          feedback: 'Use proportional stakes that defeat inertia without creating catastrophic downside.'
        }
      ],
      takeaway:
        'A promise or boundary only carries weight when backing out visibly costs you something real. Burn the escape hatch—proportionally.'
    },
    {
      id: 'gt2-winners-curse',
      module: 'game-theory-part-2',
      step: 3,
      title: 'When Winning Means You Overpaid',
      scenario: 'Winner’s Curse — The 10-Bidder Auction',
      domain: 'Personal',
      hook: 'In a bidding war for uncertain value, the winner is usually the bidder whose estimate overshot reality the most.',
      icon: 'scale',
      story:
        'Oil companies bidding for drilling leases discovered a painful pattern: even when every geologist’s estimate was unbiased on average, the company that won the auction almost always lost money. The exact same trap hits homebuyers in heated 10-offer bidding wars.',
      gameLabel: 'Common-value auction (uncertain worth) · True value $500k ± noisy guesses',
      tool: 'auction',
      layers: [
        {
          label: 'Step 1 · Read the Players & Payoffs',
          prompt: 'Assume ten smart homebuyers independently estimate a fixer-upper’s true value ($500k). Some guess low ($440k), some guess high ($575k). Who wins?',
          choices: [
            {
              text: 'The bidder with the single highest—and therefore most overly optimistic—estimate wins the auction',
              tag: 'Selection bias',
              correct: true,
              aha: 'Winning a crowded auction is new information: it tells you that nine other informed bidders thought it was worth LESS than you did.'
            },
            {
              text: 'The bidder whose estimate is closest to the true $500k average wins',
              tag: 'Average fallacy',
              correct: false,
              nudge: 'Auctions do not award the prize to the average guess—they award it to the *highest* extreme guess!'
            },
            {
              text: 'Having more competing bidders pushes the winning price closer to true value',
              tag: 'Opposite effect',
              correct: false,
              nudge: 'More bidders widens the extreme tail—making the highest mistaken guess even higher.'
            }
          ]
        },
        {
          label: 'Step 2 · Spot the Equilibrium / Trap',
          prompt: 'Why does the Winner’s Curse strike hardest on fixer-uppers, corporate acquisitions, and free-agent bidding wars?',
          choices: [
            {
              text: 'Because true value is uncertain and shared across bidders—so beating a huge crowd usually signals you missed a hidden cost',
              tag: 'Common-value curse',
              correct: true,
              aha: 'The more uncertain the value and the more bidders in the room, the bigger the built-in overpayment hidden inside "winning."'
            },
            {
              text: 'Because auctioneers always rig the bidding order',
              tag: 'Wrong cause',
              correct: false,
              nudge: 'Even in a 100% honest auction with honest bidders, pure math creates the Winner’s Curse.'
            },
            {
              text: 'Because nobody brought a calculator to the open house',
              tag: 'Surface guess',
              correct: false,
              nudge: 'Even PhD petroleum engineers fell for the Winner’s Curse until they learned to bid conditionally on winning.'
            }
          ]
        },
        {
          label: 'Step 3 · Change the Game',
          prompt: 'How do experienced bidders neutralize the Winner’s Curse before entering a crowded auction?',
          choices: [
            {
              text: 'Bid your raw optimistic estimate and add 5% extra in the final minute so you do not lose',
              tag: 'Fever trap',
              correct: false,
              nudge: 'Last-minute auction fever stacks emotional overpayment right on top of statistical overpayment.'
            },
            {
              text: 'Set a shaved walk-away cap in advance assuming your guess is the highest in the room—and buy better inspection data to shrink uncertainty',
              tag: 'Bid shading + info ✓',
              correct: true,
              aha: 'Two defenses beat the Winner’s Curse: shade your bid down as bidder count grows, and shrink uncertainty with real inspection facts.'
            },
            {
              text: 'Never make an offer on anything anyone else wants',
              tag: 'Over-correction',
              correct: false,
              nudge: 'You can still win great deals—just shade your max bid for crowd size and stick to your pre-written cap.'
            }
          ]
        }
      ],
      gameInsight:
        'Winning a crowded auction tells you everyone else valued it lower than you did. Shade your max bid down as bidder count rises—and write your walk-away cap before bidding starts.',
      moves: [
        {
          id: 'a',
          title: 'Raise your offer by $40k during the final hour because eight other buyers clearly see something special',
          sub: 'Chases the crowd straight into the Winner’s Curse.',
          correct: false,
          feedback: 'Eight other buyers stopping below your new bid is a warning light, not confirmation.'
        },
        {
          id: 'b',
          title: 'Run a real contractor inspection first, shave your max bid down for the 8-bidder crowd, and walk away calmly if bidding passes your written cap',
          sub: 'Shrinks uncertainty and prices in the statistical Winner’s Curse.',
          correct: true
        },
        {
          id: 'c',
          title: 'Waive every inspection contingency so your bid looks cleaner than everyone else’s',
          sub: 'Maximizes uncertainty—which magnifies the Winner’s Curse.',
          correct: false,
          feedback: 'Waiving inspections hides the exact defects other bidders may have spotted.'
        }
      ],
      takeaway:
        'In a crowded bid for uncertain value, winning is often the first sign you overpaid. Shade your bid for crowd size and lock a hard walk-away cap.'
    },
    {
      id: 'gt2-free-rider',
      module: 'game-theory-part-2',
      step: 4,
      title: 'Fix Free Riders Without Nagging',
      scenario: 'Free Rider Problem — The 4-Person Group Project',
      domain: 'Work',
      hook: 'When everyone gets the reward whether or not they contributed, one person carries the load while three quietly coast.',
      icon: 'graph',
      story:
        'Four teammates share ownership of a big quarterly customer handbook. There is one shared credit line and zero named sections. By Week 3, one conscientious teammate has written 85% of the doc while three others promise they will "jump in to polish at the end."',
      gameLabel: 'Shared public good · Individual effort cost vs. Shared group reward',
      tool: 'turnstile',
      turnstileOptions: [
        {
          id: 'shared',
          tag: 'Free-Rider Trap',
          title: 'One Big Shared Grade',
          note: 'Classic Free Rider Problem: each person gets the full credit whether they work 10 hours or 0—so coasting looks smart alone.'
        },
        {
          id: 'nag',
          tag: 'Burnout Loop',
          title: 'Reminder Emails & Guilt',
          note: 'Policing teammates drains the hardest worker and breeds resentment without changing the underlying shared-credit payoff.'
        },
        {
          id: 'pods',
          tag: 'Stronger Fix ✓',
          title: 'Named Sections + Small Pods',
          note: 'Turns an anonymous crowd into clear individual ownership: when your name sits beside Chapter 2, effort becomes visible.'
        },
        {
          id: 'turnstile',
          tag: 'Turnstile Rule ✓',
          title: 'Visible Weekly 3-Min Demo',
          note: 'Best mechanism ✓: just like a subway turnstile ties entry to paying, a brief weekly named demo makes contribution automatic and fair.'
        }
      ],
      layers: [
        {
          label: 'Step 1 · Read the Players & Payoffs',
          prompt: 'Why do otherwise capable teammates quietly coast on blurry group projects (and public goods go unfunded)?',
          choices: [
            {
              text: 'Because effort is private and costly while the reward is shared equally—making letting others pay the individually tempting move',
              tag: 'Free Rider payoff',
              correct: true,
              aha: 'Just like its twin, Tragedy of the Commons (Systems · Part 2), Free Riding happens when personal cost is divorced from shared benefit.'
            },
            {
              text: 'Because three out of four teammates never care about the outcome',
              tag: 'Character blame',
              correct: false,
              nudge: 'They want the handbook finished—they simply gain even more if someone else absorbs the weekend writing.'
            },
            {
              text: 'Because four people are always slower than one person',
              tag: 'Size myth',
              correct: false,
              nudge: 'Four people with clear named slices ship far faster than one exhausted hero.'
            }
          ]
        },
        {
          label: 'Step 2 · Spot the Equilibrium / Trap',
          prompt: 'What happens if the conscientious worker silently pulls two all-nighters to save the project?',
          choices: [
            {
              text: 'The group ships once—and permanently learns that waiting works, locking in free-riding on every future project',
              tag: 'Rewarding coasting',
              correct: true,
              aha: 'Rescuing a blurry group project in secret confirms the free riders’ bet—and burns out your best contributor.'
            },
            {
              text: 'Everyone feels so inspired that they volunteer double effort next quarter',
              tag: 'Rare fantasy',
              correct: false,
              nudge: 'Unstructured shared credit usually repeats the exact same imbalance next quarter.'
            },
            {
              text: 'The free riders are automatically penalized by the shared grade',
              tag: 'Opposite effect',
              correct: false,
              nudge: 'Shared credit gives the exact same grade to the coaster and the hero.'
            }
          ]
        },
        {
          label: 'Step 3 · Change the Game',
          prompt: 'How do you install a clean "turnstile" that eliminates free-riding before resentment starts?',
          choices: [
            {
              text: 'Split the project on Day 1 into four small, named deliverables with a 10-minute Friday show-and-tell where each owner walks through their piece',
              tag: 'Named turnstile ✓',
              correct: true,
              aha: 'Visibility + small named ownership reconnects personal contribution to personal reputation—no nagging required.'
            },
            {
              text: 'Send daily passive-aggressive reminders to the group chat',
              tag: 'Friction only',
              correct: false,
              nudge: 'Nagging treats the symptom while leaving blurred responsibility untouched.'
            },
            {
              text: 'Refuse to ever collaborate on team projects again',
              tag: 'Avoidance',
              correct: false,
              nudge: 'You do not need to work alone—just design clear individual ownership inside the group.'
            }
          ]
        }
      ],
      gameInsight:
        'Free riding thrives wherever benefit is shared and effort is invisible. Install a lightweight turnstile: small named slices + visible weekly demos.',
      moves: [
        {
          id: 'a',
          title: 'Stay up until 2 AM finishing all four chapters yourself so the handbook looks great on Monday',
          sub: 'Saves Monday while permanently rewarding free-riding.',
          correct: false,
          feedback: 'Quiet heroics hide the structure problem and train everyone to coast next time too.'
        },
        {
          id: 'b',
          title: 'Split the handbook into four named chapters on Day 1 and add a 10-minute Friday walkthrough where each owner demos their draft',
          sub: 'Makes contribution visible and fair without policing or drama.',
          correct: true
        },
        {
          id: 'c',
          title: 'Wait until the night before launch and copy the manager on an angry complaint',
          sub: 'Escalates conflict after the deadline is already blown.',
          correct: false,
          feedback: 'Fix the contribution structure on Day 1 instead of blowing up on the final night.'
        }
      ],
      takeaway:
        'When everyone benefits whether they pay in or not, rational people coast. Fix Free Riders with small named ownership and visible check-ins.'
    },
    {
      id: 'gt2-beauty-contest',
      module: 'game-theory-part-2',
      step: 5,
      title: 'Don’t Lose Yourself in the Mirror',
      scenario: 'The Beauty Contest — Guessing What Others Guess',
      domain: 'Work',
      hook: 'In bubbles and hype markets, buyers stop pricing real value and start guessing what the next buyer will guess—until the music stops.',
      icon: 'pulse',
      story:
        'John Maynard Keynes compared speculative markets to a newspaper contest where readers do not pick the photo *they* like best—they pick the photo they think *everyone else* thinks everyone else will pick. Prices can climb for years on pure mirror-gazing before snapping back to reality.',
      gameLabel: 'Hype asset / trendy product pivot · Intrinsic value vs. Crowd mirror guessing',
      tool: 'mirror',
      mirrorLevels: [
        {
          id: 'l0',
          tag: 'Level 0 · Bedrock',
          title: 'Intrinsic Ground Truth',
          note: 'What is this actually worth if no hype buyer shows up tomorrow? Cash flow, real utility, or lasting customer love.'
        },
        {
          id: 'l1',
          tag: 'Level 1 · Crowd Taste',
          title: 'What the Crowd Likes Now',
          note: 'Useful for marketing and positioning—dangerous if you confuse short-term applause with durable value.'
        },
        {
          id: 'l2',
          tag: 'Level 2+ · Hall of Mirrors',
          title: 'Guessing What Others Guess',
          note: 'Bubble territory: buyers pay 5× real value only because they expect a future buyer to pay 7×—fragile the instant sentiment turns.'
        },
        {
          id: 'anchor',
          tag: 'Mastery Anchor ✓',
          title: 'Price Reality + Read Sentiment',
          note: 'Mastery move ✓: understand crowd psychology without letting it unhook your valuation or product roadmap from real ground truth.'
        }
      ],
      layers: [
        {
          label: 'Step 1 · Read the Players & Payoffs',
          prompt: 'Why can an overpriced collectible, meme stock, or trendy feature keep soaring long after everyone knows it is overvalued?',
          choices: [
            {
              text: 'Because players are no longer pricing real value—each buyer is betting they can sell higher to the next crowd-guesser',
              tag: 'Recursive guessing',
              correct: true,
              aha: 'That is Keynes’s Beauty Contest: even skeptical players buy if they believe *other* buyers will keep bidding higher.'
            },
            {
              text: 'Because rising prices always prove rising underlying quality',
              tag: 'Price = value myth',
              correct: false,
              nudge: 'Prices can detach from underlying value for years when everyone is playing the mirror game.'
            },
            {
              text: 'Because markets are always 100% immune to crowd psychology',
              tag: 'False calm',
              correct: false,
              nudge: 'Reflexive crowd guessing drives both booms and crashes across housing, shares, and tech trends.'
            }
          ]
        },
        {
          label: 'Step 2 · Spot the Equilibrium / Trap',
          prompt: 'What happens the moment you build your career, savings, or product purely on Level-2 crowd guessing?',
          choices: [
            {
              text: 'You stay safe only while a bigger crowd keeps arriving—the moment narrative flips, there is zero floor underneath you',
              tag: 'No bedrock floor',
              correct: true,
              aha: 'In a Beauty Contest bubble, everyone heads for the exact same exit door on the exact same Tuesday.'
            },
            {
              text: 'You can always tell the exact day before the crowd changes its mind',
              tag: 'Timing illusion',
              correct: false,
              nudge: 'Every bubble participant thinks they will exit five minutes before everyone else—which is impossible for the crowd.'
            },
            {
              text: 'Crowd consensus never changes once established',
              tag: 'Static myth',
              correct: false,
              nudge: 'Because hype rests on guesses about guesses, tiny cracks flip consensus overnight.'
            }
          ]
        },
        {
          label: 'Step 3 · Change the Game',
          prompt: 'A hot hype wave hits your industry (or investment circle). How do you play with Mastery?',
          choices: [
            {
              text: 'Go all-in late in the wave because everyone at dinner says prices only go up',
              tag: 'Late mirror chase',
              correct: false,
              nudge: 'When dinner-table consensus is unanimous, you are usually the final buyer holding the bag.'
            },
            {
              text: 'Anchor to Level-0 ground truth (real cash flow or customer problem), cap speculative exposure small, and never rely on a "greater fool" to bail you out',
              tag: 'Ground-truth anchor ✓',
              correct: true,
              aha: 'Knowing the Beauty Contest lets you read crowd waves clearly—while anchoring your core bets to real value that survives when hype fades.'
            },
            {
              text: 'Ignore what customers or markets think altogether',
              tag: 'Blind hermit',
              correct: false,
              nudge: 'Read sentiment clearly for timing and positioning—just never bet your foundation on pure hype.'
            }
          ]
        }
      ],
      gameInsight:
        'In a Beauty Contest, everyone guesses at everyone else’s guess. Read crowd momentum with open eyes, yet anchor every big bet to Level-0 ground truth.',
      moves: [
        {
          id: 'a',
          title: 'Move half your savings into a viral collectible purely because three coworkers expect it to double again by summer',
          sub: 'Depends 100% on finding a later buyer at an even higher multiple.',
          correct: false,
          feedback: 'If your only thesis is "someone else will pay more next month," you have zero floor when sentiment shifts.'
        },
        {
          id: 'b',
          title: 'Ask "Would I happily hold or build this if the hype stopped tomorrow?"—keep core capital and roadmap anchored to real value, and cap speculative bets tiny',
          sub: 'Reads the Beauty Contest clearly without losing your Level-0 bedrock.',
          correct: true
        },
        {
          id: 'c',
          title: 'Short-sell the hype wave with borrowed money right away because it is clearly irrational',
          sub: 'Forgets Keynes’s famous warning: crowds can stay irrational longer than leverage survives.',
          correct: false,
          feedback: 'Even when you spot a bubble, Beauty Contest waves can keep climbing far longer than leveraged bets can hold.'
        }
      ],
      takeaway:
        'When everyone is guessing what everyone else will pick, prices float on air. Read the crowd—yet anchor big decisions to real ground truth.'
    }
  ];

  // Game Theory Part 1 — 14-Rule Foundations Field Guide
  const GT_FIELD_GUIDE_FILTERS = [
    { id: 'all', label: 'All 14' },
    { id: 'readgame', label: 'Read the Game' },
    { id: 'trust', label: 'Repeated Trust' },
    { id: 'payoffs', label: 'Change Payoffs' }
  ];

  const GT_FIELD_GUIDE_RULES = [
    {
      num: '01',
      cat: 'readgame',
      catLabel: 'Read the Game',
      title: 'Zero-Sum vs. Positive-Sum Games',
      example: 'A poker table is zero-sum; a job, trade, or partnership can leave both sides ahead when you add a second variable.',
      rule: 'Before fighting over a fixed slice, list two things that cost you little and mean a lot to the other side—and grow the pie.'
    },
    {
      num: '02',
      cat: 'readgame',
      catLabel: 'Read the Game',
      title: 'Step Into the Other Player’s Chair',
      example: 'A client pushing back on price is often protecting budget certainty, not trying to squeeze your craft.',
      rule: 'Never assume the other side is irrational. Ask what makes their current move the smartest response from their side of the board.'
    },
    {
      num: '03',
      cat: 'readgame',
      catLabel: 'Read the Game',
      title: 'Spot a Nash Equilibrium Trap',
      example: 'At a concert everyone stands up: nobody sees better, yet nobody can sit down alone without losing their view.',
      rule: 'When everyone stays stuck in a worse outcome because moving solo hurts, stop blaming individuals and change the shared rule.'
    },
    {
      num: '04',
      cat: 'readgame',
      catLabel: 'Read the Game',
      title: 'Check Whether the Game Is One-Shot or Repeated',
      example: 'A tourist-trap café can serve stale pasta because diners never return; a neighborhood bistro lives on repeat visits.',
      rule: 'How someone treats you depends heavily on whether they expect to see you again. Never trust a big stake to an unanchored one-shot deal.'
    },
    {
      num: '05',
      cat: 'readgame',
      catLabel: 'Read the Game',
      title: 'Separate Conflict From Coordination (Stag Hunt)',
      example: 'Two friends staying in safe jobs instead of co-founding do not want to cheat each other—they only fear jumping alone.',
      rule: 'Check whether a stalemate is greed or fear. In a Stag Hunt, small simultaneous milestones unlock the big win.'
    },
    {
      num: '06',
      cat: 'trust',
      catLabel: 'Repeated Trust',
      title: 'Play Tit for Tat in Repeated Relationships',
      example: 'In Axelrod’s tournaments, "cooperate first, copy the other side’s last move" beat far trickier schemes.',
      rule: 'Start generous on Move 1, answer breaches promptly and proportionally, and forgive the instant fair play returns.'
    },
    {
      num: '07',
      cat: 'trust',
      catLabel: 'Repeated Trust',
      title: 'Add a Touch of Forgiveness for Real-World Noise',
      example: 'One misread email or delayed flight should not trigger a permanent cold war with a trusted partner.',
      rule: 'Verify whether a single slip was genuine noise before retaliating—and always leave an easy bridge back to cooperation.'
    },
    {
      num: '08',
      cat: 'trust',
      catLabel: 'Repeated Trust',
      title: 'Lengthen the Shadow of the Future',
      example: 'Splitting a contractor job into staged milestones with local referrals turns a risky one-shot into a repeat game.',
      rule: 'Whenever trust feels thin, break one big leap into smaller repeating rounds so both sides profit from keeping their word.'
    },
    {
      num: '09',
      cat: 'trust',
      catLabel: 'Repeated Trust',
      title: 'Be Predictable and Easy to Read',
      example: 'Partners cooperate fastest when they know your standards, your generosity, and your clear boundary upfront.',
      rule: 'Clarity beats cleverness in repeated games. Tell partners plainly what earns your loyalty and what crosses your line.'
    },
    {
      num: '10',
      cat: 'trust',
      catLabel: 'Repeated Trust',
      title: 'Watch Out for Endgame Effects',
      example: 'Even long-time partners can cut corners once everyone knows a contract ends permanently on Friday.',
      rule: 'Notice when a repeated relationship is nearing a known final round—tighten verification or link reputation beyond the close.'
    },
    {
      num: '11',
      cat: 'payoffs',
      catLabel: 'Change Payoffs',
      title: 'Coordinate Everyone to Sit Down Together',
      example: 'A team-wide 6 PM scheduled-send norm breaks the 9 PM Slack reply race without forcing anyone to look slow solo.',
      rule: 'To escape a bad Nash norm, propose a crisp shared rule that moves the whole room at the exact same moment.'
    },
    {
      num: '12',
      cat: 'payoffs',
      catLabel: 'Change Payoffs',
      title: 'Use Simultaneous Small Steps for Trust Leaps',
      example: 'Shipping a weekend prototype and splitting setup fees 50/50 proves commitment before anyone resigns.',
      rule: 'Replace blind one-sided leaps with small simultaneous moves where both players show skin in the game together.'
    },
    {
      num: '13',
      cat: 'payoffs',
      catLabel: 'Change Payoffs',
      title: 'Look for Asymmetric Value Currencies',
      example: 'Speed, flexibility, public case studies, and guaranteed follow-on work often bridge a cash gap effortlessly.',
      rule: 'When price stalls a deal, list three non-cash currencies that cost one player little and unlock huge value for the other.'
    },
    {
      num: '14',
      cat: 'payoffs',
      catLabel: 'Change Payoffs',
      title: 'Change the Game Before Arguing Harder',
      example: 'Lecturing people inside a broken incentive setup rarely works; redrawing the board fixes behavior automatically.',
      rule: 'When the same standoff keeps repeating, stop arguing louder inside the current payoffs—redesign the rules of the game.'
    }
  ];

  // Game Theory Part 2 — 14-Rule Mastery Field Guide
  const GT2_FIELD_GUIDE_FILTERS = [
    { id: 'all', label: 'All 14' },
    { id: 'signals', label: 'Signals & Stakes' },
    { id: 'auctions', label: 'Auctions & Free Riders' },
    { id: 'crowds', label: 'Crowds & Bubbles' }
  ];

  const GT2_FIELD_GUIDE_RULES = [
    {
      num: '01',
      cat: 'signals',
      catLabel: 'Signals & Stakes',
      title: 'Signalling: Costly Proof Beats Cheap Talk',
      example: 'A 10-year replacement warranty proves durability because a shoddy maker would go broke copying it.',
      rule: 'Discount claims anyone can say for free. Trust actions that would genuinely hurt the sender if they were bluffing.'
    },
    {
      num: '02',
      cat: 'signals',
      catLabel: 'Signals & Stakes',
      title: 'Design Asymmetric Signals When You Have Real Skill',
      example: 'A crisp 1-page tear-down or paid work sample is effortless for real talent and painful for a bluffer to imitate.',
      rule: 'Stand out by choosing proof that is cheap for you because you are genuinely capable—and expensive for fakers.'
    },
    {
      num: '03',
      cat: 'signals',
      catLabel: 'Signals & Stakes',
      title: 'Burning the Boats (Credible Commitment)',
      example: 'Announcing a live demo date to 20 peers removes quiet excuses because backing out now costs reputation.',
      rule: 'A promise or boundary moves people only when they see you cannot effortlessly retreat. Lock in proportional stakes.'
    },
    {
      num: '04',
      cat: 'signals',
      catLabel: 'Signals & Stakes',
      title: 'Verify Direction Before Burning Any Boat',
      example: 'Commit publicly to shipping Issue #1 on Friday—not quitting your job before writing a single draft.',
      rule: 'Burn escape hatches on disciplined execution, never on unvalidated Type 1 guesses.'
    },
    {
      num: '05',
      cat: 'signals',
      catLabel: 'Signals & Stakes',
      title: 'Make Your Commitment Visible to the Right Player',
      example: 'An invisible deadline nobody knows about moves neither your own discipline nor the other side of the table.',
      rule: 'A commitment changes the game only when the person whose expectations you need to shift can clearly see the stake.'
    },
    {
      num: '06',
      cat: 'auctions',
      catLabel: 'Auctions & Free Riders',
      title: 'Winner’s Curse in Uncertain Auctions',
      example: 'In oil lease bids and 10-offer housing wars, the highest estimate is usually the one that overestimated the most.',
      rule: 'Treat winning a crowded bid as new information: everyone else valued it lower. Shade your bid down as bidder count grows.'
    },
    {
      num: '07',
      cat: 'auctions',
      catLabel: 'Auctions & Free Riders',
      title: 'Write Your Hard Walk-Away Cap Before Bidding Starts',
      example: 'Writing a ceiling before entering an open house prevents last-minute auction fever from adding $40k.',
      rule: 'Never recalculate your maximum price while the clock is ticking. Lock your walk-away number in a calm room.'
    },
    {
      num: '08',
      cat: 'auctions',
      catLabel: 'Auctions & Free Riders',
      title: 'Shrink Uncertainty Before Competing',
      example: 'Paying for a real contractor inspection exposes hidden defects before you bid against uninformed optimists.',
      rule: 'The Winner’s Curse feeds on guesswork. Spend small upfront effort on real facts to narrow your valuation error.'
    },
    {
      num: '09',
      cat: 'auctions',
      catLabel: 'Auctions & Free Riders',
      title: 'Fix the Free Rider Problem With Named Slices',
      example: 'Group projects fail under one blurry shared grade—and thrive when each member owns a clear named chapter.',
      rule: 'Whenever everyone gets the reward regardless of effort, break the work into small named pieces tied to visible check-ins.'
    },
    {
      num: '10',
      cat: 'auctions',
      catLabel: 'Auctions & Free Riders',
      title: 'Connect Free Riders & Tragedy of the Commons',
      example: 'Free riders under-contribute to shared builds; commons grabbers over-extract from shared pools (see Systems · Part 2).',
      rule: 'Both public-goods traps share one cure: clear boundaries, visible individual usage/effort, and small accountable groups.'
    },
    {
      num: '11',
      cat: 'crowds',
      catLabel: 'Crowds & Bubbles',
      title: 'Keynes’s Beauty Contest (Recursive Guessing)',
      example: 'Speculative buyers stop pricing real value and start guessing what the next crowd of buyers will guess.',
      rule: 'Ask plainly whether you are pricing Level-0 reality or betting on a Level-2 crowd wave before putting capital at risk.'
    },
    {
      num: '12',
      cat: 'crowds',
      catLabel: 'Crowds & Bubbles',
      title: 'Demand a Level-0 Bedrock Floor',
      example: 'Ask: "Would I still want to own this house, stock, or product if no hype buyer shows up for five years?"',
      rule: 'Never put core savings or career bets into something whose only floor is finding a more optimistic buyer next month.'
    },
    {
      num: '13',
      cat: 'crowds',
      catLabel: 'Crowds & Bubbles',
      title: 'Respect Momentum Without Using Fragile Leverage',
      example: 'Spotting a bubble early does not protect a leveraged bet against it—crowds can stay euphoric for years.',
      rule: 'Step away from Beauty Contest bubbles cleanly rather than risking borrowed money trying to time the exact peak.'
    },
    {
      num: '14',
      cat: 'crowds',
      catLabel: 'Crowds & Bubbles',
      title: 'Design the Mechanism, Not Just Your Move',
      example: 'A paid trial, a named weekly demo, or a pre-written walk-away cap wins the game before emotions even arrive.',
      rule: 'Great strategists do not rely on heroic willpower mid-game—they set up signals, stakes, and turnstiles upfront.'
    }
  ];

  // Apply Starters & Hints for Game Theory Part 1 & Part 2
  const APPLY_GT_STARTERS = {
    work: [
      {
        label: 'Client Discount Standoff (Grow the Pie)',
        situation: 'A repeat client wants a 25% discount while keeping the full Q1 deliverable scope',
        gameType: 'Zero-Sum Trap',
        player: 'Client VP needs Q1 spend under $15k while still hitting their board launch date',
        trap: 'Haggling over one flat number pits my margin directly against their budget cap',
        move: 'Keep full unit rate, trim Q1 to the core launch kit at $14.5k, and pre-book Q2 expansion',
        firstStep: 'Send a crisp 2-option proposal today (Core Q1 Launch vs. Full 2-Quarter Retainer)'
      },
      {
        label: 'After-Hours Slack Race (Nash Trap)',
        situation: 'Everyone replies to Slack at 9 PM because nobody wants to look slower than teammates',
        gameType: 'Nash Equilibrium',
        player: 'Teammates want quiet evenings too, yet fear looking uncommitted if they mute alone',
        trap: 'Sitting out solo looks like slacking while everyone else stays standing',
        move: 'Adopt a team-wide 6 PM scheduled-send norm with phone calls reserved for true P0 outages',
        firstStep: 'Propose a 2-week team trial at Monday standup so everyone switches together'
      }
    ],
    personal: [
      {
        label: 'Co-Founding Leap With a Friend (Stag Hunt)',
        situation: 'My friend and I keep talking about building a business, yet neither wants to quit first',
        gameType: 'Stag Hunt',
        player: 'My friend wants the upside too, yet fears quitting their safe salary if I hesitate',
        trap: 'Both staying safe is a stable equilibrium until we prove commitment simultaneously',
        move: 'Run a 6-week weekend build splitting costs 50/50 with a shared resignation trigger at 3 paid pilots',
        firstStep: 'Agree on our 6-week milestone doc and open a shared project repo this Saturday'
      },
      {
        label: 'Hiring a Home Contractor (Repeated Game)',
        situation: 'Hiring a contractor for a $12k kitchen project with zero prior relationship',
        gameType: 'Repeated Game',
        player: 'Contractor wants smooth cash flow and future local jobs without scope surprises',
        trap: 'Paying 80% upfront to an out-of-area stranger turns the job into a risky one-shot game',
        move: 'Pick a neighbor-referred pro and structure 4 milestone payments tied to visible inspections',
        firstStep: 'Ask 3 neighbors for referrals today and write clear milestone sign-off criteria'
      }
    ]
  };

  const GT_TYPE_HINTS = {
    'Zero-Sum Trap':
      'Zero-Sum Trap: both sides are fighting over a fixed slice instead of adding variables that grow the whole pie.',
    'Nash Equilibrium':
      'Nash Equilibrium: nobody can improve by moving alone—coordinate a shared rule so everyone shifts together.',
    'Repeated Game':
      'Repeated Game: behavior improves when tomorrow’s rounds matter—add milestones, referrals, and clear Tit-for-Tat norms.',
    'Stag Hunt':
      'Stag Hunt: both sides want the big win and only fear jumping alone—use small simultaneous proof steps.'
  };

  const APPLY_GT2_STARTERS = {
    work: [
      {
        label: 'Senior Hire Screening (Costly Signal)',
        situation: 'Hiring a senior engineer where every resume and interview sounds equally polished',
        mech: 'Costly Signal',
        trap: 'Rehearsed interview answers are cheap talk that fakers copy easily',
        truth: 'Whether they can debug and ship clean work under real project constraints',
        mechanism: 'Replace the third talk interview with a paid 4-hour real codebase work sample',
        cap: 'Pass only if they ship clean tests & clear trade-off notes within the 4-hour box'
      },
      {
        label: 'Cross-Team Project Coasting (Free-Rider Turnstile)',
        situation: 'Four teammates share one launch deck and one person keeps carrying 80% of the work',
        mech: 'Free-Rider Turnstile',
        trap: 'Blurry shared credit makes letting the busiest teammate finish feel effortless',
        truth: 'Each person’s real weekly progress on their own section',
        mechanism: 'Assign named section owners on Day 1 + a 10-minute Friday live walkthrough',
        cap: 'Any unstarted section by Wednesday triggers an immediate scope cut or reassignment'
      }
    ],
    personal: [
      {
        label: 'Hot Housing Bidding War (Winner’s Curse Cap)',
        situation: 'Bidding on a fixer-upper home with 8 competing offers due Sunday night',
        mech: "Winner's Curse Cap",
        trap: 'Winning against 8 bidders usually means you underestimated repair costs more than everyone else',
        truth: 'Actual roof/plumbing repair cost plus fair neighborhood comps',
        mechanism: 'Bring a contractor for a pre-offer walk-through and shade our max bid down 8% for crowd size',
        cap: 'Hard walk-away ceiling at $485k written down before Sunday—zero last-minute bumps'
      },
      {
        label: 'Shipping a Personal Goal (Burn the Boats)',
        situation: 'Postponing my first public portfolio/newsletter launch for four straight months',
        mech: 'Burn the Boats',
        trap: 'Private Sunday-night promises have zero cost to break on busy Tuesdays',
        truth: 'I only need one focused 3-hour sprint once the escape hatch is closed',
        mechanism: 'Invite 15 friends to a Friday 9 AM launch email today so backing out costs real pride',
        cap: 'Ship a clean 600-word v1 by Thursday 8 PM—no redesigns allowed before publishing'
      }
    ]
  };

  const GT2_MECH_HINTS = {
    'Costly Signal':
      'Costly Signal: replace easy claims with proof that is genuinely expensive for low-quality fakers to imitate.',
    'Burn the Boats':
      'Burn the Boats: remove your quiet retreat with a visible, proportional stake so follow-through is unmistakable.',
    "Winner's Curse Cap":
      "Winner's Curse Cap: shade your max bid for crowd size, shrink uncertainty with real facts, and lock a hard walk-away ceiling.",
    'Free-Rider Turnstile':
      'Free-Rider Turnstile: break shared credit into small named slices paired with visible weekly check-ins.',
    'Beauty Contest Guard':
      'Beauty Contest Guard: separate crowd hype from Level-0 ground truth so you never depend on a greater fool.'
  };

  // =========================================================================
  // Authored SVG Icons (Consistent rounded stroke & fill voice, zero emoji)
  // =========================================================================

  function getStoneIconSvg(name) {
    switch (name) {
      case 'clock':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="currentColor" stroke-width="2.7"/>
          <path d="M16 10.5v6l4 2.5" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      case 'bolt':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M17.5 4.5L8 17.5h7.2L14 27.5l10-13h-7.2l.7-10z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
        </svg>`;
      case 'compass':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="currentColor" stroke-width="2.6"/>
          <path d="M20.8 11.2l-2.6 7-7 2.6 2.6-7 7-2.6z" fill="currentColor"/>
        </svg>`;
      case 'ripple':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="3.2" fill="currentColor"/>
          <circle cx="16" cy="16" r="7.5" stroke="currentColor" stroke-width="2.4"/>
          <circle cx="16" cy="16" r="11.6" stroke="currentColor" stroke-width="2" stroke-dasharray="3.5 3.5"/>
        </svg>`;
      case 'waves':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M5 12c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 4.5-2.5 7 0" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M5 18.5c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 4.5-2.5 7 0" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M8.5 24.5c2-1.8 4-1.8 6 0s4 1.8 6 0" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
        </svg>`;
      case 'horizon':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" stroke="currentColor" stroke-width="2.5"/>
          <path d="M16 9v7l5.2 3.2" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="16" cy="16" r="2" fill="currentColor"/>
        </svg>`;
      case 'scale':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 6v19M9 25h14M7 12h18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M7 12l-2.5 6h5L7 12zM25 12l-2.5 6h5L25 12z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
        </svg>`;
      case 'shield':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 5.5l9 3.5v6.8c0 5.6-3.8 9.7-9 11.4-5.2-1.7-9-5.8-9-11.4V9l9-3.5z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M12.2 16.2l2.6 2.6 5.2-5.4" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      case 'loop':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="9.5" stroke="currentColor" stroke-width="2.5"/>
          <circle cx="16" cy="16" r="3" fill="currentColor"/>
          <circle cx="16" cy="6.5" r="2.4" fill="currentColor"/>
          <circle cx="25.5" cy="16" r="2.4" fill="currentColor"/>
          <circle cx="6.5" cy="16" r="2.4" fill="currentColor"/>
        </svg>`;
      case 'bars':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="6" y="10" width="4.5" height="16" rx="2.2" fill="currentColor"/>
          <rect x="13.75" y="18" width="4.5" height="8" rx="2.2" fill="currentColor" fill-opacity="0.45" stroke="currentColor" stroke-width="2"/>
          <rect x="21.5" y="10" width="4.5" height="16" rx="2.2" fill="currentColor"/>
        </svg>`;
      case 'stair':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M6 25h5.5v-5.5H17V14h5.5V8.5H26" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M22.5 8.5H26V12" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      case 'stack':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="6" y="7" width="20" height="5" rx="2.2" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2.3"/>
          <rect x="6" y="14" width="20" height="5" rx="2.2" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.3"/>
          <rect x="6" y="21" width="20" height="5" rx="2.2" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="2.3"/>
        </svg>`;
      case 'spark':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 5l2.6 7.4L26 15l-7.4 2.6L16 25l-2.6-7.4L6 15l7.4-2.6L16 5z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
        </svg>`;
      case 'rocket':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 5c4.5 2.4 6.5 7 6.5 12l-3.8 3.2h-5.4L9.5 17c0-5 2-9.6 6.5-12z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="16" cy="13.5" r="2.2" fill="currentColor"/>
          <path d="M12.5 23.5l3.5 3.5 3.5-3.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      case 'target':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" stroke="currentColor" stroke-width="2.4"/>
          <circle cx="16" cy="16" r="6" stroke="currentColor" stroke-width="2.3"/>
          <circle cx="16" cy="16" r="2.4" fill="currentColor"/>
        </svg>`;
      case 'door':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M8.5 26V13a7.5 7.5 0 0 1 15 0v13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M6 26h20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M13 18.5h6M16.5 15.5l2.8 3-2.8 3" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      case 'pulse':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M4.5 17h5l3-8 5 14 3.5-9 2.5 3h4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      case 'graph':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="3.4" fill="currentColor"/>
          <circle cx="8" cy="9" r="2.6" stroke="currentColor" stroke-width="2.2"/>
          <circle cx="24" cy="9" r="2.6" stroke="currentColor" stroke-width="2.2"/>
          <circle cx="8" cy="23" r="2.6" stroke="currentColor" stroke-width="2.2"/>
          <circle cx="24" cy="23" r="2.6" stroke="currentColor" stroke-width="2.2"/>
          <path d="M13.5 13.8L10 10.8M18.5 13.8L22 10.8M13.5 18.2L10 21.2M18.5 18.2L22 21.2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
        </svg>`;
      case 'commons':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="12.5" cy="14" r="6.5" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.3"/>
          <circle cx="19.5" cy="14" r="6.5" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.3"/>
          <circle cx="16" cy="20" r="6.5" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.3"/>
        </svg>`;
      case 'ladder':
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M10.5 6v20M21.5 6v20M10.5 10.5h11M10.5 16h11M10.5 21.5h11" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`;
      case 'sun':
      default:
        return `<svg class="stone-glyph" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="5.5" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2.6"/>
          <path d="M16 5.5v2.3M16 24.2v2.3M5.5 16h2.3M24.2 16h2.3M8.6 8.6l1.7 1.7M21.7 21.7l1.7 1.7M23.4 8.6l-1.7 1.7M10.3 21.7l-1.7 1.7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`;
    }
  }

  const STAR_BADGE_SVG = `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M10 2.5l2.2 4.6 5.1.7-3.7 3.5.9 5.1L10 14l-4.5 2.4.9-5.1-3.7-3.5 5.1-.7L10 2.5z" fill="currentColor"/>
  </svg>`;

  const CHECK_SM_SVG = `<svg class="icon-sm" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4.5 10.5l3.5 3.5 7.5-8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

  // =========================================================================
  // Persistent State (localStorage: cairn-v1-sunlit + optional account sync)
  // =========================================================================

  const WORKBENCH_MAX_ITEMS = 100;
  const ACTIVITY_DATE_MAX = 400;
  const MAX_STREAK_VALUE = 10000;
  const MAX_RULES_LIST = 200;
  const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;
  const SAFE_ID_RE = /^[a-zA-Z0-9_-]+$/;

  function getLocalDateKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function isValidCalendarDate(key) {
    if (typeof key !== 'string' || !DATE_KEY_RE.test(key)) return false;
    const [y, m, d] = key.split('-').map(Number);
    if (m < 1 || m > 12 || d < 1 || d > 31) return false;
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }

  function dateKeyToDayIndex(key) {
    const [y, m, d] = key.split('-').map(Number);
    return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  }

  function clampStreakValue(val) {
    const n = Number(val);
    if (!Number.isFinite(n) || n <= 0) return 0;
    return Math.min(MAX_STREAK_VALUE, Math.floor(n));
  }

  function sanitizeActivityDates(arr) {
    if (!Array.isArray(arr)) return [];
    const unique = Array.from(
      new Set(arr.filter((d) => isValidCalendarDate(d)))
    ).sort();
    return unique.length > ACTIVITY_DATE_MAX ? unique.slice(-ACTIVITY_DATE_MAX) : unique;
  }

  function computeStreakStats(dates, todayKey = getLocalDateKey()) {
    const clean = sanitizeActivityDates(dates);
    if (clean.length === 0) {
      return { streakCurrent: 0, streakLongest: 0 };
    }
    const indices = clean.map(dateKeyToDayIndex);
    let longest = 1;
    let run = 1;
    for (let i = 1; i < indices.length; i++) {
      if (indices[i] - indices[i - 1] === 1) {
        run += 1;
        if (run > longest) longest = run;
      } else {
        run = 1;
      }
    }
    const safeTodayKey = isValidCalendarDate(todayKey) ? todayKey : getLocalDateKey();
    const todayIdx = dateKeyToDayIndex(safeTodayKey);
    let anchorIdx = -1;
    for (let i = indices.length - 1; i >= 0; i--) {
      if (indices[i] <= todayIdx + 1) {
        anchorIdx = i;
        break;
      }
    }
    let current = 0;
    if (anchorIdx >= 0 && indices[anchorIdx] >= todayIdx - 1) {
      current = 1;
      for (let i = anchorIdx - 1; i >= 0; i--) {
        if (indices[i + 1] - indices[i] === 1) {
          current += 1;
        } else {
          break;
        }
      }
    }
    const streakCurrent = clampStreakValue(current);
    const streakLongest = Math.max(clampStreakValue(longest), streakCurrent);
    return { streakCurrent, streakLongest };
  }

  function makeEntryId(prefix) {
    const rand = Math.random().toString(36).slice(2, 6);
    return `${prefix}-${Date.now().toString(36)}-${rand}`;
  }

  const SLOT_ID_RE = /^s[0-9]{2}$/;
  const FORBIDDEN_WB_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
  const AUTH_HINT_STORAGE_KEY = 'cairn-v1-sunlit-auth-hint';
  const META_STORAGE_KEY = 'cairn-v1-sunlit-meta';

  function allocateWorkbenchSlotId(list) {
    const used = new Set();
    if (Array.isArray(list)) {
      for (const item of list) {
        if (item && typeof item.id === 'string' && SLOT_ID_RE.test(item.id)) {
          used.add(item.id);
        }
      }
    }
    for (let i = 0; i < WORKBENCH_MAX_ITEMS; i += 1) {
      const slot = `s${String(i).padStart(2, '0')}`;
      if (!used.has(slot)) return slot;
    }
    if (Array.isArray(list) && list.length > 0) {
      const oldest = list[list.length - 1];
      if (oldest && typeof oldest.id === 'string' && SLOT_ID_RE.test(oldest.id)) {
        return oldest.id;
      }
    }
    return 's00';
  }

  function sanitizeWorkbenchValue(val, maxLen = 1000) {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val.slice(0, maxLen);
    if (typeof val === 'boolean') return val;
    if (typeof val === 'number') return Number.isFinite(val) ? val : 0;
    return '';
  }

  function sanitizeWorkbenchList(arr, prefix) {
    if (!Array.isArray(arr)) return [];
    const seen = new Set();
    const out = [];
    for (const raw of arr) {
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue;
      const candidateId =
        typeof raw.id === 'string' && SAFE_ID_RE.test(raw.id) && raw.id.length <= 80
          ? raw.id
          : makeEntryId(prefix);
      if (seen.has(candidateId)) continue;
      seen.add(candidateId);
      const createdAt =
        typeof raw.createdAt === 'string' && raw.createdAt
          ? raw.createdAt.slice(0, 64)
          : typeof raw.date === 'string' && DATE_KEY_RE.test(raw.date)
          ? `${raw.date}T00:00:00.000Z`
          : new Date().toISOString();
      const updatedAt =
        typeof raw.updatedAt === 'string' && raw.updatedAt
          ? raw.updatedAt.slice(0, 64)
          : createdAt;

      const clean = Object.create(null);
      for (const [k, v] of Object.entries(raw)) {
        if (FORBIDDEN_WB_KEYS.has(k)) continue;
        if (k === 'beliefs') {
          if (Array.isArray(v)) {
            clean.beliefs = v
              .filter((b) => b && typeof b === 'object' && !Array.isArray(b))
              .slice(0, 20)
              .map((b) => ({
                tag: typeof b.tag === 'string' ? b.tag.slice(0, 40) : 'habit',
                text: typeof b.text === 'string' ? b.text.slice(0, 500) : ''
              }));
          } else {
            clean.beliefs = [];
          }
          continue;
        }
        if (Array.isArray(v)) {
          clean[k] = v
            .filter((x) => typeof x === 'string')
            .slice(0, 20)
            .map((x) => x.slice(0, 500));
          continue;
        }
        clean[k] = sanitizeWorkbenchValue(v, 1000);
      }
      out.push({ ...clean, id: candidateId, createdAt, updatedAt });
      if (out.length >= WORKBENCH_MAX_ITEMS) break;
    }
    return out;
  }

  function createDefaultState() {
    return {
      activeTopic: 'first-principles',
      activeFpPart: 1,
      activeSoPart: 1,
      activeSysPart: 1,
      activeGtPart: 1,
      completedIds: [],
      completedFp2Ids: [],
      completedSecondOrderIds: [],
      completedSo2Ids: [],
      completedSystemsIds: [],
      completedSys2Ids: [],
      completedGameTheoryIds: [],
      completedGt2Ids: [],
      fp2UnlockedEarly: false,
      so2UnlockedEarly: false,
      sys2UnlockedEarly: false,
      gt2UnlockedEarly: false,
      secondOrderUnlockedEarly: false,
      systemsUnlockedEarly: false,
      gameTheoryUnlockedEarly: false,
      soundOn: true,
      savedPeels: [],
      savedBreakdowns: [],
      savedChains: [],
      savedSo2Maps: [],
      savedSystems: [],
      savedSys2Blueprints: [],
      savedGtPlaybooks: [],
      savedGt2Mechanisms: [],
      savedRules: [],
      usedRules: [],
      activityDates: [],
      streakCurrent: 0,
      streakLongest: 0,
      day: 1,
      updatedAt: ''
    };
  }

  function parseStateSnapshot(parsed) {
    const fallback = createDefaultState();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return fallback;
    const validTopic =
      parsed.activeTopic === 'second-order' ||
      parsed.activeTopic === 'systems-thinking' ||
      parsed.activeTopic === 'game-theory'
        ? parsed.activeTopic
        : 'first-principles';
    const validFpIds = new Set(FP_SESSIONS.map((s) => s.id));
    const validFp2Ids = new Set(FP2_SESSIONS.map((s) => s.id));
    const validSoIds = new Set(SO_SESSIONS.map((s) => s.id));
    const validSo2Ids = new Set(SO2_SESSIONS.map((s) => s.id));
    const validSysIds = new Set(SYS_SESSIONS.map((s) => s.id));
    const validSys2Ids = new Set(SYS2_SESSIONS.map((s) => s.id));
    const validGtIds = new Set(GT_SESSIONS.map((s) => s.id));
    const validGt2Ids = new Set(GT2_SESSIONS.map((s) => s.id));
    const sanitizeIds = (arr, validSet) =>
      Array.isArray(arr) ? Array.from(new Set(arr.filter((id) => validSet.has(id)))) : [];
    const sanitizeStringList = (arr, maxItems = MAX_RULES_LIST) =>
      Array.isArray(arr)
        ? Array.from(
            new Set(
              arr
                .filter((k) => typeof k === 'string' && k.trim())
                .map((k) => k.trim().slice(0, 32))
            )
          ).slice(0, maxItems)
        : [];
    const activityDates = sanitizeActivityDates(parsed.activityDates);
    const computed = computeStreakStats(activityDates);
    const streakLongest = Math.max(
      computed.streakLongest,
      clampStreakValue(parsed.streakLongest)
    );
    const day = Math.max(
      1,
      computed.streakCurrent ||
        activityDates.length ||
        (typeof parsed.day === 'number' && Number.isFinite(parsed.day) ? parsed.day : 1)
    );
    return {
      activeTopic: validTopic,
      activeFpPart: parsed.activeFpPart === 2 ? 2 : 1,
      activeSoPart: parsed.activeSoPart === 2 ? 2 : 1,
      activeSysPart: parsed.activeSysPart === 2 ? 2 : 1,
      activeGtPart: parsed.activeGtPart === 2 ? 2 : 1,
      completedIds: sanitizeIds(parsed.completedIds, validFpIds),
      completedFp2Ids: sanitizeIds(parsed.completedFp2Ids, validFp2Ids),
      completedSecondOrderIds: sanitizeIds(parsed.completedSecondOrderIds, validSoIds),
      completedSo2Ids: sanitizeIds(parsed.completedSo2Ids, validSo2Ids),
      completedSystemsIds: sanitizeIds(parsed.completedSystemsIds, validSysIds),
      completedSys2Ids: sanitizeIds(parsed.completedSys2Ids, validSys2Ids),
      completedGameTheoryIds: sanitizeIds(parsed.completedGameTheoryIds, validGtIds),
      completedGt2Ids: sanitizeIds(parsed.completedGt2Ids, validGt2Ids),
      fp2UnlockedEarly: Boolean(parsed.fp2UnlockedEarly),
      so2UnlockedEarly: Boolean(parsed.so2UnlockedEarly),
      sys2UnlockedEarly: Boolean(parsed.sys2UnlockedEarly),
      gt2UnlockedEarly: Boolean(parsed.gt2UnlockedEarly),
      secondOrderUnlockedEarly: Boolean(parsed.secondOrderUnlockedEarly),
      systemsUnlockedEarly: Boolean(parsed.systemsUnlockedEarly),
      gameTheoryUnlockedEarly: Boolean(parsed.gameTheoryUnlockedEarly),
      soundOn: typeof parsed.soundOn === 'boolean' ? parsed.soundOn : true,
      savedPeels: sanitizeWorkbenchList(parsed.savedPeels, 'peel'),
      savedBreakdowns: sanitizeWorkbenchList(parsed.savedBreakdowns, 'bd'),
      savedChains: sanitizeWorkbenchList(parsed.savedChains, 'chain'),
      savedSo2Maps: sanitizeWorkbenchList(parsed.savedSo2Maps, 'so2'),
      savedSystems: sanitizeWorkbenchList(parsed.savedSystems, 'sys'),
      savedSys2Blueprints: sanitizeWorkbenchList(parsed.savedSys2Blueprints, 'sys2'),
      savedGtPlaybooks: sanitizeWorkbenchList(parsed.savedGtPlaybooks, 'gt'),
      savedGt2Mechanisms: sanitizeWorkbenchList(parsed.savedGt2Mechanisms, 'gt2'),
      savedRules: sanitizeStringList(parsed.savedRules, MAX_RULES_LIST),
      usedRules: sanitizeStringList(parsed.usedRules, MAX_RULES_LIST),
      activityDates,
      streakCurrent: computed.streakCurrent,
      streakLongest,
      day,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt.slice(0, 64) : ''
    };
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      return parseStateSnapshot(JSON.parse(raw));
    } catch (_err) {
      return createDefaultState();
    }
  }

  let profileSyncTimer = null;
  let isApplyingRemoteMerge = false;
  let syncNudgeDismissed = false;
  let lastLocalSaveOk = true;

  function getSyncBridge() {
    return typeof window !== 'undefined' && window.CairnSync ? window.CairnSync : null;
  }

  function isUserSignedIn() {
    const bridge = getSyncBridge();
    return Boolean(bridge && typeof bridge.getUser === 'function' && bridge.getUser());
  }

  function cancelPendingProfileSync() {
    if (profileSyncTimer) {
      window.clearTimeout(profileSyncTimer);
      profileSyncTimer = null;
    }
  }

  function scheduleProfileSync() {
    if (isApplyingRemoteMerge || !isUserSignedIn()) return;
    const bridge = getSyncBridge();
    if (!bridge || typeof bridge.saveProfile !== 'function') return;
    cancelPendingProfileSync();
    profileSyncTimer = window.setTimeout(() => {
      profileSyncTimer = null;
      if (!isUserSignedIn()) return;
      Promise.resolve(bridge.saveProfile(state)).catch(() => {});
    }, 450);
  }

  function evictAndSlotWorkbench(kind, entry) {
    const list = Array.isArray(state[kind]) ? state[kind] : [];
    entry.id = allocateWorkbenchSlotId(list);
    const evicted = list.length >= WORKBENCH_MAX_ITEMS ? list.slice(WORKBENCH_MAX_ITEMS - 1) : [];
    state[kind] = [entry, ...list.filter((it) => it && it.id !== entry.id)].slice(
      0,
      WORKBENCH_MAX_ITEMS
    );
    for (const oldItem of evicted) {
      if (oldItem && oldItem.id && oldItem.id !== entry.id) {
        syncWorkbenchDelete(kind, oldItem.id);
      }
    }
  }

  function syncWorkbenchSave(kind, entry) {
    if (isUserSignedIn()) {
      const bridge = getSyncBridge();
      if (bridge && typeof bridge.saveWorkbenchEntry === 'function') {
        Promise.resolve(bridge.saveWorkbenchEntry(kind, entry)).catch(() => {});
      }
      if (els.syncNudgeBanner) els.syncNudgeBanner.hidden = true;
    } else if (!lastLocalSaveOk) {
      // CRN-19: Never show "Saved on this browser." when localStorage write failed
      if (els.syncNudgeBanner) els.syncNudgeBanner.hidden = true;
    } else if (!syncNudgeDismissed && els.syncNudgeBanner) {
      els.syncNudgeBanner.hidden = false;
    }
  }

  function syncWorkbenchDelete(kind, clientId) {
    if (!isUserSignedIn()) return;
    const bridge = getSyncBridge();
    if (bridge && typeof bridge.deleteWorkbenchEntry === 'function') {
      Promise.resolve(bridge.deleteWorkbenchEntry(kind, clientId)).catch(() => {});
    }
  }

  function recordActivityToday() {
    const todayKey = getLocalDateKey();
    if (!state.activityDates.includes(todayKey)) {
      state.activityDates = sanitizeActivityDates([...state.activityDates, todayKey]);
    }
    const stats = computeStreakStats(state.activityDates, todayKey);
    state.streakCurrent = stats.streakCurrent;
    state.streakLongest = Math.max(clampStreakValue(state.streakLongest), stats.streakLongest);
    state.day = Math.max(1, state.streakCurrent || state.activityDates.length || 1);
  }

  function saveState(opts = {}) {
    const skipCloud = Boolean(opts && opts.skipCloud === true);
    if (!skipCloud) {
      state.updatedAt = new Date().toISOString();
    }
    let savedLocally = true;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      lastLocalSaveOk = true;
      if (els && els.storageWarningBanner) {
        els.storageWarningBanner.hidden = true;
      }
    } catch (_err) {
      // CRN-19: Surface honest storage warning when QuotaExceededError / SecurityError occurs
      savedLocally = false;
      lastLocalSaveOk = false;
      if (els && els.storageWarningBanner) {
        els.storageWarningBanner.hidden = false;
      }
      if (els && els.syncNudgeBanner) {
        els.syncNudgeBanner.hidden = true;
      }
    }
    if (!skipCloud) {
      scheduleProfileSync();
    }
    return savedLocally;
  }

  const state = loadState();

  function isFp2Unlocked() {
    return (
      state.completedIds.length >= FP_SESSIONS.length ||
      state.fp2UnlockedEarly === true
    );
  }

  function isFpPart2Active() {
    return state.activeTopic === 'first-principles' && state.activeFpPart === 2 && isFp2Unlocked();
  }

  function isSecondOrderUnlocked() {
    return (
      state.completedIds.length >= FP_SESSIONS.length ||
      state.secondOrderUnlockedEarly === true
    );
  }

  function isSo2Unlocked() {
    return (
      state.completedSecondOrderIds.length >= SO_SESSIONS.length ||
      state.so2UnlockedEarly === true
    );
  }

  function isSoPart2Active() {
    return state.activeTopic === 'second-order' && state.activeSoPart === 2 && isSo2Unlocked();
  }

  function isSystemsUnlocked() {
    return (
      state.completedSecondOrderIds.length >= SO_SESSIONS.length ||
      state.systemsUnlockedEarly === true
    );
  }

  function isSys2Unlocked() {
    return (
      state.completedSystemsIds.length >= SYS_SESSIONS.length ||
      state.sys2UnlockedEarly === true
    );
  }

  function isSysPart2Active() {
    return state.activeTopic === 'systems-thinking' && state.activeSysPart === 2 && isSys2Unlocked();
  }

  function isGameTheoryUnlocked() {
    return (
      state.completedSystemsIds.length >= SYS_SESSIONS.length ||
      state.gameTheoryUnlockedEarly === true
    );
  }

  function isGt2Unlocked() {
    return (
      state.completedGameTheoryIds.length >= GT_SESSIONS.length ||
      state.gt2UnlockedEarly === true
    );
  }

  function isGtPart2Active() {
    return state.activeTopic === 'game-theory' && state.activeGtPart === 2 && isGt2Unlocked();
  }

  function isFirstPrinciplesModule(mod) {
    return mod === 'first-principles' || mod === 'first-principles-part-2';
  }

  function isSecondOrderModule(mod) {
    return mod === 'second-order' || mod === 'second-order-part-2';
  }

  function isSystemsModule(mod) {
    return mod === 'systems-thinking' || mod === 'systems-thinking-part-2';
  }

  function isGameTheoryModule(mod) {
    return mod === 'game-theory' || mod === 'game-theory-part-2';
  }

  function getHeroSceneMode() {
    if (isGtPart2Active()) return 'game-theory-part-2';
    if (isSysPart2Active()) return 'systems-thinking-part-2';
    if (isSoPart2Active()) return 'second-order-part-2';
    if (isFpPart2Active()) return 'first-principles-part-2';
    return state.activeTopic;
  }

  // Ensure activeTopic & active parts never stay on a locked module
  if (state.activeFpPart === 2 && !isFp2Unlocked()) {
    state.activeFpPart = 1;
  }
  if (state.activeSoPart === 2 && !isSo2Unlocked()) {
    state.activeSoPart = 1;
  }
  if (state.activeSysPart === 2 && !isSys2Unlocked()) {
    state.activeSysPart = 1;
  }
  if (state.activeGtPart === 2 && !isGt2Unlocked()) {
    state.activeGtPart = 1;
  }
  if (state.activeTopic === 'second-order' && !isSecondOrderUnlocked()) {
    state.activeTopic = 'first-principles';
  }
  if (state.activeTopic === 'systems-thinking' && !isSystemsUnlocked()) {
    state.activeTopic = 'first-principles';
  }
  if (state.activeTopic === 'game-theory' && !isGameTheoryUnlocked()) {
    state.activeTopic = 'first-principles';
  }

  function getActiveSessions() {
    if (state.activeTopic === 'game-theory') {
      return isGtPart2Active() ? GT2_SESSIONS : GT_SESSIONS;
    }
    if (state.activeTopic === 'systems-thinking') {
      return isSysPart2Active() ? SYS2_SESSIONS : SYS_SESSIONS;
    }
    if (state.activeTopic === 'second-order') {
      return isSoPart2Active() ? SO2_SESSIONS : SO_SESSIONS;
    }
    if (isFpPart2Active()) return FP2_SESSIONS;
    return FP_SESSIONS;
  }

  function getCompletedList() {
    if (state.activeTopic === 'game-theory') {
      return isGtPart2Active() ? state.completedGt2Ids : state.completedGameTheoryIds;
    }
    if (state.activeTopic === 'systems-thinking') {
      return isSysPart2Active() ? state.completedSys2Ids : state.completedSystemsIds;
    }
    if (state.activeTopic === 'second-order') {
      return isSoPart2Active() ? state.completedSo2Ids : state.completedSecondOrderIds;
    }
    if (isFpPart2Active()) return state.completedFp2Ids;
    return state.completedIds;
  }

  function getNextUnfinishedSession() {
    const list = getActiveSessions();
    const done = getCompletedList();
    return list.find((s) => !done.includes(s.id)) || list[0];
  }

  // =========================================================================
  // Gentle Web Audio Tactile Sound Engine (zero external assets)
  // =========================================================================

  let audioCtx = null;

  function ensureAudio() {
    if (!state.soundOn) return null;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (_err) {
      return null;
    }
  }

  function playTone({ freq, endFreq, duration, type = 'sine', gain = 0.09, delay = 0 }) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.exponentialRampToValueAtTime(gain, now + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const sfx = {
    pop() {
      playTone({ freq: 310, endFreq: 690, duration: 0.13, type: 'sine', gain: 0.11 });
    },
    lock() {
      playTone({ freq: 440, endFreq: 442, duration: 0.18, type: 'triangle', gain: 0.1 });
      playTone({ freq: 659.25, duration: 0.24, type: 'sine', gain: 0.08, delay: 0.06 });
    },
    ripple(stepIdx) {
      const notes = [392.0, 493.88, 587.33];
      const base = notes[stepIdx % notes.length];
      playTone({ freq: base, endFreq: base * 1.06, duration: 0.2, type: 'sine', gain: 0.1 });
    },
    wobble() {
      playTone({ freq: 210, endFreq: 165, duration: 0.15, type: 'triangle', gain: 0.08 });
    },
    celebrate() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        playTone({ freq: f, duration: 0.34, type: 'sine', gain: 0.085, delay: idx * 0.075 });
      });
    },
    click() {
      playTone({ freq: 520, endFreq: 420, duration: 0.045, type: 'sine', gain: 0.04 });
    }
  };

  // =========================================================================
  // Canvas Micro-Confetti & Golden Spark Burst
  // =========================================================================

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let confettiAnimId = null;

  function fireConfettiBurst() {
    if (prefersReducedMotion()) return;
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#FF7A30', '#269B6C', '#F5B73B', '#F39B7E', '#FAD068', '#34B57F'];
    const originX = width * 0.5;
    const originY = height * 0.42;

    const particles = Array.from({ length: 72 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 72 + (Math.random() - 0.5) * 0.35;
      const speed = 3.6 + Math.random() * 7.8;
      return {
        x: originX + (Math.random() - 0.5) * 40,
        y: originY + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.6,
        size: 5 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        color: colors[idx % colors.length],
        shape: idx % 3 === 0 ? 'spark' : idx % 2 === 0 ? 'pill' : 'dot',
        alpha: 1
      };
    });

    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      let alive = 0;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.vx *= 0.985;
        p.rotation += p.vRot;
        p.alpha -= 0.013;

        if (p.alpha <= 0) continue;
        alive += 1;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'dot') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'spark') {
          const s = p.size * 0.72;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(0, 0, s, 0);
          ctx.quadraticCurveTo(0, 0, 0, s);
          ctx.quadraticCurveTo(0, 0, -s, 0);
          ctx.quadraticCurveTo(0, 0, 0, -s);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.roundRect(-p.size * 0.6, -p.size * 0.32, p.size * 1.2, p.size * 0.64, 3);
          ctx.fill();
        }
        ctx.restore();
      }

      if (alive > 0) {
        confettiAnimId = requestAnimationFrame(drawFrame);
      } else {
        ctx.clearRect(0, 0, width, height);
        confettiAnimId = null;
      }
    }

    confettiAnimId = requestAnimationFrame(drawFrame);
  }

  // =========================================================================
  // DOM References
  // =========================================================================

  const els = {
    topicBtn: document.getElementById('topic-switcher-btn'),
    topicPillDot: document.getElementById('topic-pill-dot'),
    topicPillLabel: document.getElementById('topic-pill-label'),
    topicLabelFull: document.getElementById('topic-label-full'),
    topicLabelCompact: document.getElementById('topic-label-compact'),
    topicPopover: document.getElementById('topic-popover'),
    topicFpRow: document.getElementById('topic-fp-row'),
    topicFpMeta: document.getElementById('topic-fp-meta'),
    topicFpBadge: document.getElementById('topic-fp-badge'),
    topicSoRow: document.getElementById('topic-so-row'),
    topicSoIcon: document.getElementById('topic-so-icon'),
    topicSoLockSvg: document.getElementById('topic-so-lock-svg'),
    topicSoRippleSvg: document.getElementById('topic-so-ripple-svg'),
    topicSoMeta: document.getElementById('topic-so-meta'),
    topicSoBadge: document.getElementById('topic-so-badge'),
    topicSysRow: document.getElementById('topic-sys-row'),
    topicSysIcon: document.getElementById('topic-sys-icon'),
    topicSysLockSvg: document.getElementById('topic-sys-lock-svg'),
    topicSysLoopSvg: document.getElementById('topic-sys-loop-svg'),
    topicSysMeta: document.getElementById('topic-sys-meta'),
    topicSysBadge: document.getElementById('topic-sys-badge'),
    topicGtRow: document.getElementById('topic-gt-row'),
    topicGtIcon: document.getElementById('topic-gt-icon'),
    topicGtLockSvg: document.getElementById('topic-gt-lock-svg'),
    topicGtBoardSvg: document.getElementById('topic-gt-board-svg'),
    topicGtMeta: document.getElementById('topic-gt-meta'),
    topicGtBadge: document.getElementById('topic-gt-badge'),
    habitRingFill: document.getElementById('habit-ring-fill'),
    habitRingText: document.getElementById('habit-ring-text'),
    globalSoundBtn: document.getElementById('global-sound-btn'),
    stageSoundBtn: document.getElementById('stage-sound-btn'),
    authSyncWrap: document.getElementById('auth-sync-wrap'),
    authSyncBtn: document.getElementById('auth-sync-btn'),
    authStatusDot: document.getElementById('auth-status-dot'),
    authAvatar: document.getElementById('auth-avatar'),
    authUserIcon: document.getElementById('auth-user-icon'),
    authSyncLabel: document.getElementById('auth-sync-label'),
    authPopover: document.getElementById('auth-popover'),
    authPopoverSignedOut: document.getElementById('auth-popover-signed-out'),
    authSigninAction: document.getElementById('auth-signin-action'),
    authPopoverSignedIn: document.getElementById('auth-popover-signed-in'),
    authPopoverAvatar: document.getElementById('auth-popover-avatar'),
    authAccountName: document.getElementById('auth-account-name'),
    authAccountEmail: document.getElementById('auth-account-email'),
    authPopoverStatusDot: document.getElementById('auth-popover-status-dot'),
    authSyncStatusText: document.getElementById('auth-sync-status-text'),
    authSignoutAction: document.getElementById('auth-signout-action'),
    authDeleteAccountAction: document.getElementById('auth-delete-account-action'),
    authDeleteConfirm: document.getElementById('auth-delete-confirm'),
    authDeleteConfirmBtn: document.getElementById('auth-delete-confirm-btn'),
    authDeleteCancelBtn: document.getElementById('auth-delete-cancel-btn'),
    authExportBackupBtn: document.getElementById('auth-export-backup-btn'),
    authExportBackupSignedIn: document.getElementById('auth-export-backup-signed-in'),
    authImportBackupBtn: document.getElementById('auth-import-backup-btn'),
    authImportBackupInput: document.getElementById('auth-import-backup-input'),
    authResetLocalBtn: document.getElementById('auth-reset-local-btn'),
    authPopoverError: document.getElementById('auth-popover-error'),
    authBrowserLink: document.getElementById('auth-browser-link'),
    storageWarningBanner: document.getElementById('storage-warning-banner'),
    syncNudgeBanner: document.getElementById('sync-nudge-banner'),
    syncNudgeSignin: document.getElementById('sync-nudge-signin'),
    syncNudgeDismiss: document.getElementById('sync-nudge-dismiss'),

    fpPartSwitch: document.getElementById('fp-part-switch'),
    fpPart1Tab: document.getElementById('fp-part1-tab'),
    fpPart2Tab: document.getElementById('fp-part2-tab'),
    fpPart1Count: document.getElementById('fp-part1-count'),
    fpPart2Count: document.getElementById('fp-part2-count'),
    fpPart2Lock: document.getElementById('fp-part2-lock'),
    fpPart2Dot: document.getElementById('fp-part2-dot'),

    heroHeading: document.getElementById('hero-heading'),
    heroLead: document.getElementById('hero-lead'),
    heroContextChip: document.getElementById('hero-context-chip'),
    heroNextName: document.getElementById('hero-next-name'),
    startTodayBtn: document.getElementById('start-today-btn'),
    startTodayLabel: document.getElementById('start-today-label'),
    heroMetaNote: document.getElementById('hero-meta-note'),
    heroArtFrame: document.getElementById('hero-art-frame'),

    pathHeading: document.getElementById('path-heading'),
    pathSub: document.getElementById('path-sub'),
    windingStage: document.getElementById('winding-stage'),
    windingSvg: document.getElementById('winding-svg'),
    trailShadow: document.getElementById('trail-shadow'),
    trailBase: document.getElementById('trail-base'),
    trailProgress: document.getElementById('trail-progress'),
    pathNodes: document.getElementById('path-nodes'),
    portalBtn: document.getElementById('next-portal-btn'),
    portalLockIcon: document.getElementById('portal-lock-icon'),
    portalStarIcon: document.getElementById('portal-star-icon'),
    portalTitle: document.getElementById('portal-title'),
    portalDesc: document.getElementById('portal-desc'),
    portalPill: document.getElementById('portal-pill'),

    applyHeading: document.getElementById('apply-heading'),
    applyLead: document.getElementById('apply-lead'),
    applyWorkLabel: document.getElementById('apply-work-label'),
    applyPersonalLabel: document.getElementById('apply-personal-label'),
    savedPeels: document.getElementById('saved-peels'),
    savedPeelsTitle: document.getElementById('saved-peels-title'),
    savedCount: document.getElementById('saved-count'),
    savedList: document.getElementById('saved-list'),

    fieldGuideSection: document.getElementById('field-guide-section'),
    guideHeading: document.getElementById('guide-heading'),
    guideSub: document.getElementById('guide-sub'),
    guideSavedStat: document.getElementById('guide-saved-stat'),
    guideSavedStatText: document.getElementById('guide-saved-stat-text'),
    guideUsedStat: document.getElementById('guide-used-stat'),
    guideUsedStatText: document.getElementById('guide-used-stat-text'),
    guideSpotlight: document.getElementById('guide-spotlight'),
    spotlightKickerText: document.getElementById('spotlight-kicker-text'),
    spotlightCat: document.getElementById('spotlight-cat'),
    spotlightShuffleBtn: document.getElementById('spotlight-shuffle-btn'),
    spotlightTitle: document.getElementById('spotlight-title'),
    spotlightExample: document.getElementById('spotlight-example'),
    spotlightRevealBtn: document.getElementById('spotlight-reveal-btn'),
    spotlightRulePanel: document.getElementById('spotlight-rule-panel'),
    spotlightRuleText: document.getElementById('spotlight-rule-text'),
    spotlightSaveBtn: document.getElementById('spotlight-save-btn'),
    spotlightSaveLabel: document.getElementById('spotlight-save-label'),
    spotlightUsedBtn: document.getElementById('spotlight-used-btn'),
    spotlightUsedLabel: document.getElementById('spotlight-used-label'),
    spotlightApplyBtn: document.getElementById('spotlight-apply-btn'),
    spotlightShareBtn: document.getElementById('spotlight-share-btn'),
    spotlightShareLabel: document.getElementById('spotlight-share-label'),
    guideFilters: document.getElementById('guide-filters'),
    guideSearchInput: document.getElementById('guide-search-input'),
    guideSearchClear: document.getElementById('guide-search-clear'),
    guideFlipAllBtn: document.getElementById('guide-flip-all-btn'),
    guideFlipAllLabel: document.getElementById('guide-flip-all-label'),
    guideEmpty: document.getElementById('guide-empty'),
    guideEmptyTitle: document.getElementById('guide-empty-title'),
    guideEmptySub: document.getElementById('guide-empty-sub'),
    guideEmptyAction: document.getElementById('guide-empty-action'),
    guideGrid: document.getElementById('guide-grid'),
    guideMoreWrap: document.getElementById('guide-more-wrap'),
    guideMoreBtn: document.getElementById('guide-more-btn'),
    guideMoreLabel: document.getElementById('guide-more-label'),

    // Session Stage Modal
    sessionModal: document.getElementById('session-modal'),
    sessionCloseBtn: document.getElementById('session-close-btn'),
    stageProgressFill: document.getElementById('stage-progress-fill'),
    viewPeel: document.getElementById('view-peel'),
    viewChain: document.getElementById('view-chain'),
    viewSystem: document.getElementById('view-system'),
    viewMove: document.getElementById('view-move'),
    viewShare: document.getElementById('view-share'),
    stageContextChip: document.getElementById('stage-context-chip'),
    stageTitle: document.getElementById('stage-title'),
    stageStory: document.getElementById('stage-story'),
    fpWhysBox: document.getElementById('fp-whys-box'),
    fpWhysCount: document.getElementById('fp-whys-count'),
    fpWhysTrail: document.getElementById('fp-whys-trail'),
    btnFpAskWhy: document.getElementById('btn-fp-ask-why'),
    btnFpAskWhyLabel: document.getElementById('btn-fp-ask-why-label'),
    btnFpTherefore: document.getElementById('btn-fp-therefore'),
    btnFpThereforeLabel: document.getElementById('btn-fp-therefore-label'),
    fpWhysTraps: document.getElementById('fp-whys-traps'),
    fp2FrhgBox: document.getElementById('fp2-frhg-box'),
    fp2FrhgCount: document.getElementById('fp2-frhg-count'),
    fp2FrhgList: document.getElementById('fp2-frhg-list'),
    fp2FrhgNote: document.getElementById('fp2-frhg-note'),
    fp2GoalBox: document.getElementById('fp2-goal-box'),
    fp2GoalCount: document.getElementById('fp2-goal-count'),
    fp2GoalStairs: document.getElementById('fp2-goal-stairs'),
    fp2GoalNote: document.getElementById('fp2-goal-note'),
    fp2LimitBox: document.getElementById('fp2-limit-box'),
    fp2LimitCount: document.getElementById('fp2-limit-count'),
    fp2LimitTree: document.getElementById('fp2-limit-tree'),
    fp2LimitNote: document.getElementById('fp2-limit-note'),
    fp2ChainBox: document.getElementById('fp2-chain-box'),
    fp2ChainStepsPill: document.getElementById('fp2-chain-steps-pill'),
    fp2ChainPct: document.getElementById('fp2-chain-pct'),
    fp2ChainSub: document.getElementById('fp2-chain-sub'),
    fp2ChainFill: document.getElementById('fp2-chain-fill'),
    fp2ChainSlider: document.getElementById('fp2-chain-slider'),
    fp2ChainNote: document.getElementById('fp2-chain-note'),
    fpGateBox: document.getElementById('fp-gate-box'),
    fpGateCount: document.getElementById('fp-gate-count'),
    fpGatePills: document.getElementById('fp-gate-pills'),
    fpGateNote: document.getElementById('fp-gate-note'),
    blocksRemainingPill: document.getElementById('blocks-remaining-pill'),
    clayStack: document.getElementById('clay-stack'),
    bedrockTray: document.getElementById('bedrock-tray'),
    bedrockSlots: document.getElementById('bedrock-slots'),
    ahaToast: document.getElementById('aha-toast'),
    ahaText: document.getElementById('aha-text'),
    btnPeelHabit: document.getElementById('btn-peel-habit'),
    btnKeepFact: document.getElementById('btn-keep-fact'),

    // Second-Order Chain Stage elements
    soStageContextChip: document.getElementById('so-stage-context-chip'),
    soStageTitle: document.getElementById('so-stage-title'),
    soStageStory: document.getElementById('so-stage-story'),
    soGateBox: document.getElementById('so-gate-box'),
    soGateCount: document.getElementById('so-gate-count'),
    soGatePills: document.getElementById('so-gate-pills'),
    soGateNote: document.getElementById('so-gate-note'),
    soDialBox: document.getElementById('so-dial-box'),
    soDialCount: document.getElementById('so-dial-count'),
    soHorizonDial: document.getElementById('so-horizon-dial'),
    soHorizonValence: document.getElementById('so-horizon-valence'),
    soHorizonText: document.getElementById('so-horizon-text'),
    so2IncentiveBox: document.getElementById('so2-incentive-box'),
    so2IncentiveCount: document.getElementById('so2-incentive-count'),
    so2IncentiveGrid: document.getElementById('so2-incentive-grid'),
    so2IncentiveNote: document.getElementById('so2-incentive-note'),
    so2GoodhartBox: document.getElementById('so2-goodhart-box'),
    so2GoodhartCount: document.getElementById('so2-goodhart-count'),
    so2GoodhartCards: document.getElementById('so2-goodhart-cards'),
    so2GoodhartNote: document.getElementById('so2-goodhart-note'),
    so2DoorBox: document.getElementById('so2-door-box'),
    so2DoorCount: document.getElementById('so2-door-count'),
    so2DoorList: document.getElementById('so2-door-list'),
    so2DoorNote: document.getElementById('so2-door-note'),
    so2StakeholderBox: document.getElementById('so2-stakeholder-box'),
    so2StakeholderCount: document.getElementById('so2-stakeholder-count'),
    so2StakeholderGrid: document.getElementById('so2-stakeholder-grid'),
    so2StakeholderNote: document.getElementById('so2-stakeholder-note'),
    so2CompoundBox: document.getElementById('so2-compound-box'),
    so2CompoundPill: document.getElementById('so2-compound-pill'),
    so2CompoundVal: document.getElementById('so2-compound-val'),
    so2CompoundSub: document.getElementById('so2-compound-sub'),
    so2CompoundFill: document.getElementById('so2-compound-fill'),
    so2CompoundSlider: document.getElementById('so2-compound-slider'),
    so2CompoundNote: document.getElementById('so2-compound-note'),
    dominoRippleBar: document.getElementById('domino-ripple-bar'),
    dominoTrackFill: document.getElementById('domino-track-fill'),
    chainPrompt: document.getElementById('chain-prompt'),
    chainStepPill: document.getElementById('chain-step-pill'),
    chainBoard: document.getElementById('chain-board'),
    soDecisionText: document.getElementById('so-decision-text'),
    soChainRows: document.getElementById('so-chain-rows'),
    soAhaToast: document.getElementById('so-aha-toast'),
    soAhaText: document.getElementById('so-aha-text'),
    soChainChoices: document.getElementById('so-chain-choices'),
    soBottomBar: document.getElementById('so-bottom-bar'),
    btnReadBottomRow: document.getElementById('btn-read-bottom-row'),
    btnReadBottomLabel: document.getElementById('btn-read-bottom-label'),

    // Systems Thinking Iceberg Stage elements
    sysStageContextChip: document.getElementById('sys-stage-context-chip'),
    sysStageTitle: document.getElementById('sys-stage-title'),
    sysStageStory: document.getElementById('sys-stage-story'),
    sysBottleneckBox: document.getElementById('sys-bottleneck-box'),
    sysBottleneckCount: document.getElementById('sys-bottleneck-count'),
    sysThroughputBars: document.getElementById('sys-throughput-bars'),
    sysBottleneckNote: document.getElementById('sys-bottleneck-note'),
    sysStaircaseBox: document.getElementById('sys-staircase-box'),
    sysStaircaseCount: document.getElementById('sys-staircase-count'),
    sysLeverageStairs: document.getElementById('sys-leverage-stairs'),
    sysStaircaseNote: document.getElementById('sys-staircase-note'),
    sys2KeystoneBox: document.getElementById('sys2-keystone-box'),
    sys2KeystoneCount: document.getElementById('sys2-keystone-count'),
    sys2KeystoneGrid: document.getElementById('sys2-keystone-grid'),
    sys2KeystoneNote: document.getElementById('sys2-keystone-note'),
    sys2DelayBox: document.getElementById('sys2-delay-box'),
    sys2DelayPill: document.getElementById('sys2-delay-pill'),
    sys2DelayModes: document.getElementById('sys2-delay-modes'),
    sys2DelayBars: document.getElementById('sys2-delay-bars'),
    sys2DelayNote: document.getElementById('sys2-delay-note'),
    sys2ArchetypeBox: document.getElementById('sys2-archetype-box'),
    sys2ArchetypeCount: document.getElementById('sys2-archetype-count'),
    sys2ArchetypeCards: document.getElementById('sys2-archetype-cards'),
    sys2ArchetypeNote: document.getElementById('sys2-archetype-note'),
    sys2CommonsBox: document.getElementById('sys2-commons-box'),
    sys2CommonsPill: document.getElementById('sys2-commons-pill'),
    sys2CommonsPct: document.getElementById('sys2-commons-pct'),
    sys2CommonsSub: document.getElementById('sys2-commons-sub'),
    sys2CommonsFill: document.getElementById('sys2-commons-fill'),
    btnSys2AddSync: document.getElementById('btn-sys2-add-sync'),
    btnSys2CommonsRule: document.getElementById('btn-sys2-commons-rule'),
    sys2CommonsNote: document.getElementById('sys2-commons-note'),
    sys2MeadowsBox: document.getElementById('sys2-meadows-box'),
    sys2MeadowsCount: document.getElementById('sys2-meadows-count'),
    sys2MeadowsRungs: document.getElementById('sys2-meadows-rungs'),
    sys2MeadowsNote: document.getElementById('sys2-meadows-note'),
    icebergBar: document.getElementById('iceberg-bar'),
    sysPrompt: document.getElementById('sys-prompt'),
    sysStepPill: document.getElementById('sys-step-pill'),
    sysBoard: document.getElementById('sys-board'),
    sysSystemText: document.getElementById('sys-system-text'),
    sysRows: document.getElementById('sys-rows'),
    sysAhaToast: document.getElementById('sys-aha-toast'),
    sysAhaText: document.getElementById('sys-aha-text'),
    sysChoices: document.getElementById('sys-choices'),
    sysBottomBar: document.getElementById('sys-bottom-bar'),
    btnZoomLeverage: document.getElementById('btn-zoom-leverage'),
    btnZoomLeverageLabel: document.getElementById('btn-zoom-leverage-label'),

    moveStageHeading: document.getElementById('move-stage-heading'),
    moveStageStory: document.getElementById('move-stage-story'),
    lockedFactsBar: document.getElementById('locked-facts-bar'),
    moveChoices: document.getElementById('move-choices'),
    moveFeedback: document.getElementById('move-feedback'),

    celebrateTitle: document.getElementById('celebrate-title'),
    celebrateSub: document.getElementById('celebrate-sub'),
    shareCardArt: document.getElementById('share-card-art'),
    shareCardScene: document.getElementById('share-card-scene'),
    shareCardImg: document.getElementById('share-card-img'),
    shareCardCanvasArt: document.getElementById('share-card-canvas-art'),
    shareCardPill: document.getElementById('share-card-pill'),
    shareCardQuote: document.getElementById('share-card-quote'),
    shareCardScenario: document.getElementById('share-card-scenario'),
    copyShareBtn: document.getElementById('copy-share-btn'),
    copyShareLabel: document.getElementById('copy-share-label'),
    savePngBtn: document.getElementById('save-png-btn'),
    savePngLabel: document.getElementById('save-png-label'),
    nextSessionBtn: document.getElementById('next-session-btn'),
    nextSessionLabel: document.getElementById('next-session-label'),

    // Apply Modal (First Principles)
    applyModal: document.getElementById('apply-modal'),
    applyCloseBtn: document.getElementById('apply-close-btn'),
    applyModeChip: document.getElementById('apply-mode-chip'),
    applyStepDots: document.getElementById('apply-step-dots'),
    applyStep1: document.getElementById('apply-step-1'),
    applyRuleBanner: document.getElementById('apply-rule-banner'),
    applyRuleEyebrow: document.getElementById('apply-rule-eyebrow'),
    applyRuleQuote: document.getElementById('apply-rule-quote'),
    applyStep2: document.getElementById('apply-step-2'),
    applyStep3: document.getElementById('apply-step-3'),
    applyStarters: document.getElementById('apply-starters'),
    applyProblemInput: document.getElementById('apply-problem-input'),
    applyFpGates: document.getElementById('apply-fp-gates'),
    applyFpGateHint: document.getElementById('apply-fp-gate-hint'),
    applyHabit1: document.getElementById('apply-habit-1'),
    applyHabit2: document.getElementById('apply-habit-2'),
    applyFiveQPills: document.getElementById('apply-five-q-pills'),
    applyFiveQPrompt: document.getElementById('apply-five-q-prompt'),
    applyFactInput: document.getElementById('apply-fact-input'),
    applyMoveInput: document.getElementById('apply-move-input'),
    applyTestInput: document.getElementById('apply-test-input'),
    miniBlock1: document.getElementById('mini-block-1'),
    miniBlock2: document.getElementById('mini-block-2'),
    applyError1: document.getElementById('apply-error-1'),
    applyError2: document.getElementById('apply-error-2'),
    applyError3: document.getElementById('apply-error-3'),
    applyNext1: document.getElementById('apply-next-1'),
    applyBack2: document.getElementById('apply-back-2'),
    applyNext2: document.getElementById('apply-next-2'),
    applyBack3: document.getElementById('apply-back-3'),
    applySaveBtn: document.getElementById('apply-save-btn'),

    // Apply Modal (Second-Order Thinking)
    applySoModal: document.getElementById('apply-so-modal'),
    applySoCloseBtn: document.getElementById('apply-so-close-btn'),
    applySoModeChip: document.getElementById('apply-so-mode-chip'),
    applySoStepDots: document.getElementById('apply-so-step-dots'),
    applySoStep1: document.getElementById('apply-so-step-1'),
    applySoRuleBanner: document.getElementById('apply-so-rule-banner'),
    applySoRuleEyebrow: document.getElementById('apply-so-rule-eyebrow'),
    applySoRuleQuote: document.getElementById('apply-so-rule-quote'),
    applySoStep2: document.getElementById('apply-so-step-2'),
    applySoStep3: document.getElementById('apply-so-step-3'),
    applySoStarters: document.getElementById('apply-so-starters'),
    applySoDecision: document.getElementById('apply-so-decision'),
    applySoGates: document.getElementById('apply-so-gates'),
    applySoGateHint: document.getElementById('apply-so-gate-hint'),
    applySoRow1: document.getElementById('apply-so-row-1'),
    applySoRow2: document.getElementById('apply-so-row-2'),
    applySoRow3: document.getElementById('apply-so-row-3'),
    applySoBottomPreview: document.getElementById('apply-so-bottom-preview'),
    applySoBottomText: document.getElementById('apply-so-bottom-text'),
    applySo10m: document.getElementById('apply-so-10m'),
    applySo10mo: document.getElementById('apply-so-10mo'),
    applySo10y: document.getElementById('apply-so-10y'),
    applySoMove: document.getElementById('apply-so-move'),
    applySoError1: document.getElementById('apply-so-error-1'),
    applySoError2: document.getElementById('apply-so-error-2'),
    applySoError3: document.getElementById('apply-so-error-3'),
    applySoNext1: document.getElementById('apply-so-next-1'),
    applySoBack2: document.getElementById('apply-so-back-2'),
    applySoNext2: document.getElementById('apply-so-next-2'),
    applySoBack3: document.getElementById('apply-so-back-3'),
    applySoSaveBtn: document.getElementById('apply-so-save-btn'),

    // Apply Modal (Systems Thinking)
    applySysModal: document.getElementById('apply-sys-modal'),
    applySysCloseBtn: document.getElementById('apply-sys-close-btn'),
    applySysModeChip: document.getElementById('apply-sys-mode-chip'),
    applySysStepDots: document.getElementById('apply-sys-step-dots'),
    applySysStep1: document.getElementById('apply-sys-step-1'),
    applySysRuleBanner: document.getElementById('apply-sys-rule-banner'),
    applySysRuleEyebrow: document.getElementById('apply-sys-rule-eyebrow'),
    applySysRuleQuote: document.getElementById('apply-sys-rule-quote'),
    applySysStep2: document.getElementById('apply-sys-step-2'),
    applySysStep3: document.getElementById('apply-sys-step-3'),
    applySysStarters: document.getElementById('apply-sys-starters'),
    applySysProblem: document.getElementById('apply-sys-problem'),
    applySysStock: document.getElementById('apply-sys-stock'),
    applySysInflow: document.getElementById('apply-sys-inflow'),
    applySysOutflow: document.getElementById('apply-sys-outflow'),
    applySysBottleneck: document.getElementById('apply-sys-bottleneck'),
    applySysStairs: document.getElementById('apply-sys-stairs'),
    applySysLevelHint: document.getElementById('apply-sys-level-hint'),
    applySysMove: document.getElementById('apply-sys-move'),
    applySysError1: document.getElementById('apply-sys-error-1'),
    applySysError2: document.getElementById('apply-sys-error-2'),
    applySysError3: document.getElementById('apply-sys-error-3'),
    applySysNext1: document.getElementById('apply-sys-next-1'),
    applySysBack2: document.getElementById('apply-sys-back-2'),
    applySysNext2: document.getElementById('apply-sys-next-2'),
    applySysBack3: document.getElementById('apply-sys-back-3'),
    applySysSaveBtn: document.getElementById('apply-sys-save-btn'),

    // Game Theory Stage & Micro-Toys
    viewGame: document.getElementById('view-game'),
    gtStageContextChip: document.getElementById('gt-stage-context-chip'),
    gtStageTitle: document.getElementById('gt-stage-title'),
    gtStageStory: document.getElementById('gt-stage-story'),
    gtPieBox: document.getElementById('gt-pie-box'),
    gtPiePill: document.getElementById('gt-pie-pill'),
    gtPieModes: document.getElementById('gt-pie-modes'),
    gtPieNote: document.getElementById('gt-pie-note'),
    gtMatrixBox: document.getElementById('gt-matrix-box'),
    gtMatrixCount: document.getElementById('gt-matrix-count'),
    gtMatrixGrid: document.getElementById('gt-matrix-grid'),
    gtMatrixNote: document.getElementById('gt-matrix-note'),
    gtHorizonBox: document.getElementById('gt-horizon-box'),
    gtHorizonCount: document.getElementById('gt-horizon-count'),
    gtHorizonRow: document.getElementById('gt-horizon-row'),
    gtHorizonNote: document.getElementById('gt-horizon-note'),
    gtTftBox: document.getElementById('gt-tft-box'),
    gtTftCount: document.getElementById('gt-tft-count'),
    gtTftGrid: document.getElementById('gt-tft-grid'),
    gtTftNote: document.getElementById('gt-tft-note'),
    gtStagBox: document.getElementById('gt-stag-box'),
    gtStagCount: document.getElementById('gt-stag-count'),
    gtStagStairs: document.getElementById('gt-stag-stairs'),
    gtStagNote: document.getElementById('gt-stag-note'),
    gt2SignalBox: document.getElementById('gt2-signal-box'),
    gt2SignalCount: document.getElementById('gt2-signal-count'),
    gt2SignalList: document.getElementById('gt2-signal-list'),
    gt2SignalNote: document.getElementById('gt2-signal-note'),
    gt2CommitBox: document.getElementById('gt2-commit-box'),
    gt2CommitCount: document.getElementById('gt2-commit-count'),
    gt2CommitStairs: document.getElementById('gt2-commit-stairs'),
    gt2CommitNote: document.getElementById('gt2-commit-note'),
    gt2AuctionBox: document.getElementById('gt2-auction-box'),
    gt2AuctionPill: document.getElementById('gt2-auction-pill'),
    gt2AuctionVal: document.getElementById('gt2-auction-val'),
    gt2AuctionSub: document.getElementById('gt2-auction-sub'),
    gt2AuctionFill: document.getElementById('gt2-auction-fill'),
    gt2AuctionSlider: document.getElementById('gt2-auction-slider'),
    gt2AuctionNote: document.getElementById('gt2-auction-note'),
    gt2TurnstileBox: document.getElementById('gt2-turnstile-box'),
    gt2TurnstileCount: document.getElementById('gt2-turnstile-count'),
    gt2TurnstileGrid: document.getElementById('gt2-turnstile-grid'),
    gt2TurnstileNote: document.getElementById('gt2-turnstile-note'),
    gt2MirrorBox: document.getElementById('gt2-mirror-box'),
    gt2MirrorCount: document.getElementById('gt2-mirror-count'),
    gt2MirrorGrid: document.getElementById('gt2-mirror-grid'),
    gt2MirrorNote: document.getElementById('gt2-mirror-note'),
    gtBoardBar: document.getElementById('gt-board-bar'),
    gtPrompt: document.getElementById('gt-prompt'),
    gtStepPill: document.getElementById('gt-step-pill'),
    gtBoard: document.getElementById('gt-board'),
    gtGameText: document.getElementById('gt-game-text'),
    gtRows: document.getElementById('gt-rows'),
    gtAhaToast: document.getElementById('gt-aha-toast'),
    gtAhaText: document.getElementById('gt-aha-text'),
    gtChoices: document.getElementById('gt-choices'),
    gtBottomBar: document.getElementById('gt-bottom-bar'),
    btnGtShiftGame: document.getElementById('btn-gt-shift-game'),
    btnGtShiftLabel: document.getElementById('btn-gt-shift-label'),

    // Apply Modal (Game Theory Part 1)
    applyGtModal: document.getElementById('apply-gt-modal'),
    applyGtCloseBtn: document.getElementById('apply-gt-close-btn'),
    applyGtModeChip: document.getElementById('apply-gt-mode-chip'),
    applyGtStepDots: document.getElementById('apply-gt-step-dots'),
    applyGtStep1: document.getElementById('apply-gt-step-1'),
    applyGtRuleBanner: document.getElementById('apply-gt-rule-banner'),
    applyGtRuleEyebrow: document.getElementById('apply-gt-rule-eyebrow'),
    applyGtRuleQuote: document.getElementById('apply-gt-rule-quote'),
    applyGtStep2: document.getElementById('apply-gt-step-2'),
    applyGtStep3: document.getElementById('apply-gt-step-3'),
    applyGtStarters: document.getElementById('apply-gt-starters'),
    applyGtSituation: document.getElementById('apply-gt-situation'),
    applyGtTypePills: document.getElementById('apply-gt-type-pills'),
    applyGtTypeHint: document.getElementById('apply-gt-type-hint'),
    applyGtPlayer: document.getElementById('apply-gt-player'),
    applyGtTrap: document.getElementById('apply-gt-trap'),
    applyGtMove: document.getElementById('apply-gt-move'),
    applyGtFirstStep: document.getElementById('apply-gt-first-step'),
    applyGtError1: document.getElementById('apply-gt-error-1'),
    applyGtError2: document.getElementById('apply-gt-error-2'),
    applyGtError3: document.getElementById('apply-gt-error-3'),
    applyGtNext1: document.getElementById('apply-gt-next-1'),
    applyGtBack2: document.getElementById('apply-gt-back-2'),
    applyGtNext2: document.getElementById('apply-gt-next-2'),
    applyGtBack3: document.getElementById('apply-gt-back-3'),
    applyGtSaveBtn: document.getElementById('apply-gt-save-btn'),

    // Apply Modal (Game Theory Part 2)
    applyGt2Modal: document.getElementById('apply-gt2-modal'),
    applyGt2CloseBtn: document.getElementById('apply-gt2-close-btn'),
    applyGt2ModeChip: document.getElementById('apply-gt2-mode-chip'),
    applyGt2StepDots: document.getElementById('apply-gt2-step-dots'),
    applyGt2Step1: document.getElementById('apply-gt2-step-1'),
    applyGt2RuleBanner: document.getElementById('apply-gt2-rule-banner'),
    applyGt2RuleEyebrow: document.getElementById('apply-gt2-rule-eyebrow'),
    applyGt2RuleQuote: document.getElementById('apply-gt2-rule-quote'),
    applyGt2Step2: document.getElementById('apply-gt2-step-2'),
    applyGt2Step3: document.getElementById('apply-gt2-step-3'),
    applyGt2Starters: document.getElementById('apply-gt2-starters'),
    applyGt2Situation: document.getElementById('apply-gt2-situation'),
    applyGt2MechPills: document.getElementById('apply-gt2-mech-pills'),
    applyGt2MechHint: document.getElementById('apply-gt2-mech-hint'),
    applyGt2Trap: document.getElementById('apply-gt2-trap'),
    applyGt2Truth: document.getElementById('apply-gt2-truth'),
    applyGt2Mechanism: document.getElementById('apply-gt2-mechanism'),
    applyGt2Cap: document.getElementById('apply-gt2-cap'),
    applyGt2Error1: document.getElementById('apply-gt2-error-1'),
    applyGt2Error2: document.getElementById('apply-gt2-error-2'),
    applyGt2Error3: document.getElementById('apply-gt2-error-3'),
    applyGt2Next1: document.getElementById('apply-gt2-next-1'),
    applyGt2Back2: document.getElementById('apply-gt2-back-2'),
    applyGt2Next2: document.getElementById('apply-gt2-next-2'),
    applyGt2Back3: document.getElementById('apply-gt2-back-3'),
    applyGt2SaveBtn: document.getElementById('apply-gt2-save-btn'),

    // Game Theory Teaser Modals (Part 1 & Part 2)
    gtModal: document.getElementById('gt-modal'),
    gtModalCloseBtn: document.getElementById('gt-modal-close-btn'),
    gtProgressNote: document.getElementById('gt-progress-note'),
    gtBackSysBtn: document.getElementById('gt-back-sys-btn'),
    unlockGtEarlyBtn: document.getElementById('unlock-gt-early-btn'),
    gt2Modal: document.getElementById('gt2-modal'),
    gt2ModalCloseBtn: document.getElementById('gt2-modal-close-btn'),
    gt2ProgressNote: document.getElementById('gt2-progress-note'),
    gt2BackP1Btn: document.getElementById('gt2-back-p1-btn'),
    unlockGt2EarlyBtn: document.getElementById('unlock-gt2-early-btn'),

    // First Principles Part 2 One-Page Breakdown Modal
    applyFp2Modal: document.getElementById('apply-fp2-modal'),
    applyFp2CloseBtn: document.getElementById('apply-fp2-close-btn'),
    applyFp2ModeChip: document.getElementById('apply-fp2-mode-chip'),
    applyFp2StepDots: document.getElementById('apply-fp2-step-dots'),
    applyFp2Step1: document.getElementById('apply-fp2-step-1'),
    applyFp2Step2: document.getElementById('apply-fp2-step-2'),
    applyFp2Step3: document.getElementById('apply-fp2-step-3'),
    applyFp2RuleBanner: document.getElementById('apply-fp2-rule-banner'),
    applyFp2RuleEyebrow: document.getElementById('apply-fp2-rule-eyebrow'),
    applyFp2RuleQuote: document.getElementById('apply-fp2-rule-quote'),
    applyFp2Starters: document.getElementById('apply-fp2-starters'),
    applyFp2Problem: document.getElementById('apply-fp2-problem'),
    applyFp2Goal: document.getElementById('apply-fp2-goal'),
    applyFp2BeliefRows: document.getElementById('apply-fp2-belief-rows'),
    applyFp2B1: document.getElementById('apply-fp2-b1'),
    applyFp2B2: document.getElementById('apply-fp2-b2'),
    applyFp2B3: document.getElementById('apply-fp2-b3'),
    applyFp2StdCost: document.getElementById('apply-fp2-std-cost'),
    applyFp2MinCost: document.getElementById('apply-fp2-min-cost'),
    applyFp2Route: document.getElementById('apply-fp2-route'),
    applyFp2StdRight: document.getElementById('apply-fp2-std-right'),
    applyFp2Test: document.getElementById('apply-fp2-test'),
    applyFp2Go: document.getElementById('apply-fp2-go'),
    applyFp2Drop: document.getElementById('apply-fp2-drop'),
    applyFp2Error1: document.getElementById('apply-fp2-error-1'),
    applyFp2Error2: document.getElementById('apply-fp2-error-2'),
    applyFp2Error3: document.getElementById('apply-fp2-error-3'),
    applyFp2Next1: document.getElementById('apply-fp2-next-1'),
    applyFp2Back2: document.getElementById('apply-fp2-back-2'),
    applyFp2Next2: document.getElementById('apply-fp2-next-2'),
    applyFp2Back3: document.getElementById('apply-fp2-back-3'),
    applyFp2SaveBtn: document.getElementById('apply-fp2-save-btn'),

    // First Principles Part 2 Teaser Modal
    fp2Modal: document.getElementById('fp2-modal'),
    fp2ModalCloseBtn: document.getElementById('fp2-modal-close-btn'),
    fp2ProgressNote: document.getElementById('fp2-progress-note'),
    fp2BackP1Btn: document.getElementById('fp2-back-p1-btn'),
    unlockFp2EarlyBtn: document.getElementById('unlock-fp2-early-btn'),

    // Second-Order Part 2 Decision Brief Modal
    applySo2Modal: document.getElementById('apply-so2-modal'),
    applySo2CloseBtn: document.getElementById('apply-so2-close-btn'),
    applySo2ModeChip: document.getElementById('apply-so2-mode-chip'),
    applySo2StepDots: document.getElementById('apply-so2-step-dots'),
    applySo2Step1: document.getElementById('apply-so2-step-1'),
    applySo2Step2: document.getElementById('apply-so2-step-2'),
    applySo2Step3: document.getElementById('apply-so2-step-3'),
    applySo2RuleBanner: document.getElementById('apply-so2-rule-banner'),
    applySo2RuleEyebrow: document.getElementById('apply-so2-rule-eyebrow'),
    applySo2RuleQuote: document.getElementById('apply-so2-rule-quote'),
    applySo2Starters: document.getElementById('apply-so2-starters'),
    applySo2Decision: document.getElementById('apply-so2-decision'),
    applySo2DoorPills: document.getElementById('apply-so2-door-pills'),
    applySo2DoorHint: document.getElementById('apply-so2-door-hint'),
    applySo2Reaction: document.getElementById('apply-so2-reaction'),
    applySo2Gaming: document.getElementById('apply-so2-gaming'),
    applySo2Guardrail: document.getElementById('apply-so2-guardrail'),
    applySo2Premortem: document.getElementById('apply-so2-premortem'),
    applySo2Move: document.getElementById('apply-so2-move'),
    applySo2Tripwire: document.getElementById('apply-so2-tripwire'),
    applySo2Error1: document.getElementById('apply-so2-error-1'),
    applySo2Error2: document.getElementById('apply-so2-error-2'),
    applySo2Error3: document.getElementById('apply-so2-error-3'),
    applySo2Next1: document.getElementById('apply-so2-next-1'),
    applySo2Back2: document.getElementById('apply-so2-back-2'),
    applySo2Next2: document.getElementById('apply-so2-next-2'),
    applySo2Back3: document.getElementById('apply-so2-back-3'),
    applySo2SaveBtn: document.getElementById('apply-so2-save-btn'),

    // Systems Thinking Part 2 Architecture Blueprint Modal
    applySys2Modal: document.getElementById('apply-sys2-modal'),
    applySys2CloseBtn: document.getElementById('apply-sys2-close-btn'),
    applySys2ModeChip: document.getElementById('apply-sys2-mode-chip'),
    applySys2StepDots: document.getElementById('apply-sys2-step-dots'),
    applySys2Step1: document.getElementById('apply-sys2-step-1'),
    applySys2Step2: document.getElementById('apply-sys2-step-2'),
    applySys2Step3: document.getElementById('apply-sys2-step-3'),
    applySys2RuleBanner: document.getElementById('apply-sys2-rule-banner'),
    applySys2RuleEyebrow: document.getElementById('apply-sys2-rule-eyebrow'),
    applySys2RuleQuote: document.getElementById('apply-sys2-rule-quote'),
    applySys2Starters: document.getElementById('apply-sys2-starters'),
    applySys2Problem: document.getElementById('apply-sys2-problem'),
    applySys2ArchetypePills: document.getElementById('apply-sys2-archetype-pills'),
    applySys2ArchetypeHint: document.getElementById('apply-sys2-archetype-hint'),
    applySys2Keystone: document.getElementById('apply-sys2-keystone'),
    applySys2Delay: document.getElementById('apply-sys2-delay'),
    applySys2Infoflow: document.getElementById('apply-sys2-infoflow'),
    applySys2Levers: document.getElementById('apply-sys2-levers'),
    applySys2Move: document.getElementById('apply-sys2-move'),
    applySys2Slack: document.getElementById('apply-sys2-slack'),
    applySys2Error1: document.getElementById('apply-sys2-error-1'),
    applySys2Error2: document.getElementById('apply-sys2-error-2'),
    applySys2Error3: document.getElementById('apply-sys2-error-3'),
    applySys2Next1: document.getElementById('apply-sys2-next-1'),
    applySys2Back2: document.getElementById('apply-sys2-back-2'),
    applySys2Next2: document.getElementById('apply-sys2-next-2'),
    applySys2Back3: document.getElementById('apply-sys2-back-3'),
    applySys2SaveBtn: document.getElementById('apply-sys2-save-btn'),

    // Second-Order Part 2 Teaser Modal
    so2Modal: document.getElementById('so2-modal'),
    so2ModalCloseBtn: document.getElementById('so2-modal-close-btn'),
    so2ProgressNote: document.getElementById('so2-progress-note'),
    so2BackP1Btn: document.getElementById('so2-back-p1-btn'),
    unlockSo2EarlyBtn: document.getElementById('unlock-so2-early-btn'),

    // Systems Thinking Part 2 Teaser Modal
    sys2Modal: document.getElementById('sys2-modal'),
    sys2ModalCloseBtn: document.getElementById('sys2-modal-close-btn'),
    sys2ProgressNote: document.getElementById('sys2-progress-note'),
    sys2BackP1Btn: document.getElementById('sys2-back-p1-btn'),
    unlockSys2EarlyBtn: document.getElementById('unlock-sys2-early-btn'),

    // Systems Thinking Teaser Modal
    systemsModal: document.getElementById('systems-modal'),
    sysModalCloseBtn: document.getElementById('sys-modal-close-btn'),
    sysProgressNote: document.getElementById('sys-progress-note'),
    sysBackSoBtn: document.getElementById('sys-back-so-btn'),
    unlockSysEarlyBtn: document.getElementById('unlock-sys-early-btn'),

    // Second-Order Teaser Modal
    secondOrderModal: document.getElementById('second-order-modal'),
    soModalCloseBtn: document.getElementById('so-modal-close-btn'),
    soProgressNote: document.getElementById('so-progress-note'),
    soBackFpBtn: document.getElementById('so-back-fp-btn'),
    unlockSoEarlyBtn: document.getElementById('unlock-so-early-btn'),

    // Inversion Modal
    inversionModal: document.getElementById('inversion-modal'),
    invCloseBtn: document.getElementById('inv-close-btn'),
    invStatusChip: document.getElementById('inv-status-chip'),
    invProgressNote: document.getElementById('inv-progress-note'),
    invCtaBtn: document.getElementById('inv-cta-btn')
  };

  // =========================================================================
  // Topic Switching & Full Home Rendering
  // =========================================================================

  function resetFieldGuideUiState() {
    activeGuideFilter = 'all';
    guideSearchQuery = '';
    guideExpanded = false;
    guideSpotlightRevealed = false;
    if (els.guideSearchInput) els.guideSearchInput.value = '';
    if (els.guideSearchClear) els.guideSearchClear.hidden = true;
  }

  function resetToolNote(el) {
    if (!el) return;
    if (typeof el.dataset.defaultNote !== 'string') {
      el.dataset.defaultNote = el.textContent;
    } else {
      el.textContent = el.dataset.defaultNote;
    }
  }

  function switchTopic(topic, { playChime = false } = {}) {
    if (topic === 'second-order' && !isSecondOrderUnlocked()) {
      openSecondOrderTeaserModal();
      return;
    }
    if (topic === 'systems-thinking' && !isSystemsUnlocked()) {
      openSystemsTeaserModal();
      return;
    }
    if (topic === 'game-theory' && !isGameTheoryUnlocked()) {
      openGtTeaserModal();
      return;
    }
    state.activeTopic =
      topic === 'second-order' || topic === 'systems-thinking' || topic === 'game-theory'
        ? topic
        : 'first-principles';
    resetFieldGuideUiState();
    saveState();

    // Flip live 3D Three.js clay scene seamlessly
    const heroSceneMode = getHeroSceneMode();
    if (els.heroArtFrame) {
      els.heroArtFrame.setAttribute('data-scene-mode', heroSceneMode);
    }

    if (playChime) sfx.celebrate();
    else sfx.click();

    renderAll();
  }

  function switchModulePart(part, { playChime = false } = {}) {
    const targetPart = part === 2 ? 2 : 1;
    if (state.activeTopic === 'game-theory') {
      if (targetPart === 2 && !isGt2Unlocked()) {
        openGt2TeaserModal(els.fpPart2Tab);
        return;
      }
      state.activeGtPart = targetPart;
    } else if (state.activeTopic === 'second-order') {
      if (targetPart === 2 && !isSo2Unlocked()) {
        openSo2TeaserModal(els.fpPart2Tab);
        return;
      }
      state.activeSoPart = targetPart;
    } else if (state.activeTopic === 'systems-thinking') {
      if (targetPart === 2 && !isSys2Unlocked()) {
        openSys2TeaserModal(els.fpPart2Tab);
        return;
      }
      state.activeSysPart = targetPart;
    } else {
      if (targetPart === 2 && !isFp2Unlocked()) {
        openFp2TeaserModal(els.fpPart2Tab);
        return;
      }
      state.activeTopic = 'first-principles';
      state.activeFpPart = targetPart;
    }

    resetFieldGuideUiState();
    saveState();

    const heroSceneMode = getHeroSceneMode();
    if (els.heroArtFrame) {
      els.heroArtFrame.setAttribute('data-scene-mode', heroSceneMode);
    }
    if (playChime) sfx.celebrate();
    else sfx.click();
    renderAll();
  }

  function switchFpPart(part, opts) {
    state.activeTopic = 'first-principles';
    switchModulePart(part, opts);
  }

  function setSvgHidden(el, hidden) {
    if (!el) return;
    const hide = Boolean(hidden);
    el.toggleAttribute('hidden', hide);
    el.style.display = hide ? 'none' : '';
  }

  function syncSoundButtons() {
    [els.globalSoundBtn, els.stageSoundBtn].forEach((btn) => {
      if (!btn) return;
      const isMuted = !state.soundOn;
      btn.setAttribute('aria-pressed', String(state.soundOn));
      btn.setAttribute('aria-label', state.soundOn ? 'Sound effects on' : 'Sound effects muted');
      btn.setAttribute(
        'title',
        state.soundOn ? 'Sound effects on — tap to mute' : 'Sound effects muted — tap to unmute'
      );
      btn.classList.toggle('is-muted', isMuted);
      const onIcon = btn.querySelector('.sound-on-icon');
      const offIcon = btn.querySelector('.sound-off-icon');
      setSvgHidden(onIcon, isMuted);
      setSvgHidden(offIcon, !isMuted);
    });
  }

  function renderHeaderAndHero() {
    const isFP = state.activeTopic === 'first-principles';
    const isFP2 = isFpPart2Active();
    const isSO = state.activeTopic === 'second-order';
    const isSO2 = isSoPart2Active();
    const isSys = state.activeTopic === 'systems-thinking';
    const isSys2 = isSysPart2Active();
    const isGT = state.activeTopic === 'game-theory';
    const isGT2 = isGtPart2Active();
    const fp2Unlocked = isFp2Unlocked();
    const soUnlocked = isSecondOrderUnlocked();
    const so2Unlocked = isSo2Unlocked();
    const sysUnlocked = isSystemsUnlocked();
    const sys2Unlocked = isSys2Unlocked();
    const gtUnlocked = isGameTheoryUnlocked();
    const gt2Unlocked = isGt2Unlocked();
    const fpDone = state.completedIds.length;
    const fp2Done = state.completedFp2Ids.length;
    const soDone = state.completedSecondOrderIds.length;
    const so2Done = state.completedSo2Ids.length;
    const sysDone = state.completedSystemsIds.length;
    const sys2Done = state.completedSys2Ids.length;
    const gtDone = state.completedGameTheoryIds.length;
    const gt2Done = state.completedGt2Ids.length;

    const sessions = getActiveSessions();
    const doneList = getCompletedList();
    const doneCount = doneList.length;
    const total = sessions.length;
    const pct = doneCount / total;

    // Live 3D clay scene mode attribute
    const heroSceneMode = getHeroSceneMode();
    if (els.heroArtFrame && els.heroArtFrame.getAttribute('data-scene-mode') !== heroSceneMode) {
      els.heroArtFrame.setAttribute('data-scene-mode', heroSceneMode);
    }

    // Part 1 / Part 2 Segmented Switch (shown inside ALL four core modules)
    if (els.fpPartSwitch) {
      els.fpPartSwitch.hidden = false;
      const isPart2 = isGT ? isGT2 : isSys ? isSys2 : isSO ? isSO2 : isFP2;
      const part2Unlocked = isGT ? gt2Unlocked : isSys ? sys2Unlocked : isSO ? so2Unlocked : fp2Unlocked;
      const p1Done = isGT ? gtDone : isSys ? sysDone : isSO ? soDone : fpDone;
      const p1Total = isGT ? GT_SESSIONS.length : isSys ? SYS_SESSIONS.length : isSO ? SO_SESSIONS.length : FP_SESSIONS.length;
      const p2Done = isGT ? gt2Done : isSys ? sys2Done : isSO ? so2Done : fp2Done;
      const p2Total = isGT ? GT2_SESSIONS.length : isSys ? SYS2_SESSIONS.length : isSO ? SO2_SESSIONS.length : FP2_SESSIONS.length;

      els.fpPart1Tab.classList.toggle('is-active', !isPart2);
      els.fpPart1Tab.setAttribute('aria-selected', String(!isPart2));
      els.fpPart1Count.textContent = `${p1Done}/${p1Total}`;

      els.fpPart2Tab.classList.toggle('is-active', isPart2);
      els.fpPart2Tab.setAttribute('aria-selected', String(isPart2));
      els.fpPart2Lock.style.display = part2Unlocked ? 'none' : '';
      els.fpPart2Dot.hidden = !part2Unlocked;
      els.fpPart2Count.textContent = part2Unlocked ? `${p2Done}/${p2Total}` : 'Preview';
    }

    // Topic Switcher Pill (full label on desktop/a11y, crisp single-line label on <= 520px)
    const fullTopicName = isGT2
      ? 'Game Theory · Part 2'
      : isGT
      ? 'Game Theory'
      : isSys2
      ? 'Systems · Part 2'
      : isSys
      ? 'Systems Thinking'
      : isSO2
      ? 'Second-Order · Part 2'
      : isSO
      ? 'Second-Order Thinking'
      : isFP2
      ? 'First Principles · Part 2'
      : 'First Principles';
    const compactTopicName = isGT2
      ? 'GT · P2'
      : isGT
      ? 'Games'
      : isSys2
      ? 'Sys · Part 2'
      : isSys
      ? 'Systems'
      : isSO2
      ? 'SO · Part 2'
      : isSO
      ? 'Second-Order'
      : isFP2
      ? 'FP · Part 2'
      : 'First Principles';
    els.topicLabelFull.textContent = fullTopicName;
    els.topicLabelCompact.textContent = compactTopicName;
    els.topicBtn.setAttribute('aria-label', `Topic: ${fullTopicName}`);
    els.topicPillDot.classList.toggle('is-second-order', isSO || isGT);
    els.topicPillDot.classList.toggle('is-systems', isSys);

    // Popover Row 1: First Principles
    els.topicFpRow.classList.toggle('is-active', isFP);
    els.topicFpMeta.textContent = `${isFP ? 'Active · ' : ''}P1 ${fpDone}/${FP_SESSIONS.length} · P2 ${fp2Done}/${FP2_SESSIONS.length}`;
    els.topicFpBadge.textContent = isFP ? 'Now' : 'Switch';
    els.topicFpBadge.className = `topic-badge ${isFP ? 'is-live' : 'is-next'}`;

    // Popover Row 2: Second-Order Thinking
    els.topicSoRow.classList.toggle('is-active', isSO);
    els.topicSoRow.classList.toggle('is-locked', !soUnlocked);
    setSvgHidden(els.topicSoLockSvg, soUnlocked);
    setSvgHidden(els.topicSoRippleSvg, !soUnlocked);
    els.topicSoIcon.className = `topic-option-icon ${soUnlocked ? 'is-emerald' : 'is-gold'}`;

    if (soUnlocked) {
      els.topicSoMeta.textContent = `${isSO ? 'Active · ' : ''}P1 ${soDone}/${SO_SESSIONS.length} · P2 ${so2Done}/${SO2_SESSIONS.length}`;
      els.topicSoBadge.textContent = isSO ? 'Now' : 'Open';
      els.topicSoBadge.className = `topic-badge ${isSO ? 'is-live' : 'is-next'}`;
    } else {
      const rem = FP_SESSIONS.length - fpDone;
      els.topicSoMeta.textContent = `Unlocks after ${rem} ${rem === 1 ? 'stone' : 'stones'} · Or preview now`;
      els.topicSoBadge.textContent = 'Preview';
      els.topicSoBadge.className = 'topic-badge is-next';
    }

    // Popover Row 3: Systems Thinking
    els.topicSysRow.classList.toggle('is-active', isSys);
    els.topicSysRow.classList.toggle('is-locked', !sysUnlocked);
    setSvgHidden(els.topicSysLockSvg, sysUnlocked);
    setSvgHidden(els.topicSysLoopSvg, !sysUnlocked);
    els.topicSysIcon.className = `topic-option-icon ${sysUnlocked ? 'is-emerald' : 'is-gold'}`;

    if (sysUnlocked) {
      els.topicSysMeta.textContent = `${isSys ? 'Active · ' : ''}P1 ${sysDone}/${SYS_SESSIONS.length} · P2 ${sys2Done}/${SYS2_SESSIONS.length}`;
      els.topicSysBadge.textContent = isSys ? 'Now' : 'Open';
      els.topicSysBadge.className = `topic-badge ${isSys ? 'is-live' : 'is-next'}`;
    } else {
      const rem = SO_SESSIONS.length - soDone;
      els.topicSysMeta.textContent = `Unlocks after ${rem} Second-Order ${rem === 1 ? 'stone' : 'stones'} · Or preview now`;
      els.topicSysBadge.textContent = 'Preview';
      els.topicSysBadge.className = 'topic-badge is-next';
    }

    // Popover Row 4: Game Theory
    if (els.topicGtRow) {
      els.topicGtRow.classList.toggle('is-active', isGT);
      els.topicGtRow.classList.toggle('is-locked', !gtUnlocked);
      setSvgHidden(els.topicGtLockSvg, gtUnlocked);
      setSvgHidden(els.topicGtBoardSvg, !gtUnlocked);
      els.topicGtIcon.className = `topic-option-icon ${gtUnlocked ? 'is-emerald' : 'is-gold'}`;
      if (gtUnlocked) {
        els.topicGtMeta.textContent = `${isGT ? 'Active · ' : ''}P1 ${gtDone}/${GT_SESSIONS.length} · P2 ${gt2Done}/${GT2_SESSIONS.length}`;
        els.topicGtBadge.textContent = isGT ? 'Now' : 'Open';
        els.topicGtBadge.className = `topic-badge ${isGT ? 'is-live' : 'is-next'}`;
      } else {
        const rem = SYS_SESSIONS.length - sysDone;
        els.topicGtMeta.textContent = `Unlocks after ${rem} Systems ${rem === 1 ? 'stone' : 'stones'} · Or preview now`;
        els.topicGtBadge.textContent = 'Preview';
        els.topicGtBadge.className = 'topic-badge is-next';
      }
    }

    // Daily Habit Ring
    els.habitRingFill.style.strokeDasharray = String(RING_CIRCUMFERENCE.toFixed(2));
    els.habitRingFill.style.strokeDashoffset = String((RING_CIRCUMFERENCE * (1 - pct)).toFixed(2));
    const streakLabel =
      state.streakCurrent >= 2
        ? `${state.streakCurrent}-day streak · ${doneCount}/${total}`
        : `Day ${Math.max(1, state.streakCurrent || state.day || 1)} · ${doneCount}/${total} sessions`;
    els.habitRingText.textContent = streakLabel;
    const habitPill = els.habitRingText.closest('.habit-pill');
    if (habitPill) {
      habitPill.title =
        state.streakLongest > 0
          ? `Current streak: ${state.streakCurrent}d · Best: ${state.streakLongest}d · ${state.activityDates.length} active days`
          : 'Daily practice progress';
    }

    // Hero Card Copy
    const nextSession = getNextUnfinishedSession();
    if (isGT2) {
      els.heroHeading.textContent = 'Game Theory · Mastery';
      els.heroLead.textContent =
        'Trust costly signals over cheap talk, burn retreat boats credibly, dodge Winner’s Curse bids, fix Free Riders, and read Keynes’s Beauty Contest.';
    } else if (isGT) {
      els.heroHeading.textContent = 'Game Theory';
      els.heroLead.textContent =
        'Whenever your outcome depends on what another person chooses, read the incentives on the board—and change the game instead of fighting over a fixed pie.';
    } else if (isSys2) {
      els.heroHeading.textContent = 'Systems Thinking · Mastery';
      els.heroLead.textContent =
        'Find keystone connections, tame bullwhip delays, escape Shifting the Burden, govern shared commons, and climb Meadows’s full leverage ladder.';
    } else if (isSys) {
      els.heroHeading.textContent = 'Systems Thinking';
      els.heroLead.textContent =
        'When the same problem keeps coming back, stop fixing the surface. Find the hidden loop or bottleneck—and change it once.';
    } else if (isSO2) {
      els.heroHeading.textContent = 'Second-Order · Mastery';
      els.heroLead.textContent =
        'Spot incentive crowd-out, defeat Goodhart’s Law, separate one-way from two-way doors, respect Chesterton’s Fence, and run pre-mortems.';
    } else if (isSO) {
      els.heroHeading.textContent = 'Second-Order Thinking';
      els.heroLead.textContent =
        'Ask "And then what?" before you commit. Trace the 2nd and 3rd ripples before they catch you off guard.';
    } else if (isFP2) {
      els.heroHeading.textContent = 'First Principles · Mastery';
      els.heroLead.textContent =
        'Go straight to the source, strip hidden solutions from your goal, shorten fragile chains, and build a One-Page Breakdown.';
    } else {
      els.heroHeading.textContent = "Today's 2-Minute Session";
      els.heroLead.textContent =
        'Peel away the habits people copy on autopilot until you hit the solid ground underneath.';
    }

    els.heroContextChip.textContent = nextSession.domain;
    els.heroContextChip.classList.toggle('is-personal', nextSession.domain === 'Personal');
    els.heroNextName.textContent = `${nextSession.step}. ${nextSession.title} — ${nextSession.scenario}`;

    if (doneCount === 0) {
      els.startTodayLabel.textContent = isGT2
        ? 'Start mastery session'
        : isGT
        ? 'Start strategy session'
        : isSys2
        ? 'Start mastery session'
        : isSys
        ? 'Start systems session'
        : isSO2
        ? 'Start mastery session'
        : isSO
        ? 'Start ripple session'
        : isFP2
        ? 'Start mastery session'
        : "Start today's session";
      els.heroMetaNote.textContent = isGT2
        ? '2 min · Signals, Stakes, Auctions & Mirrors'
        : isGT
        ? '2 min · Nash Matrix, Tit for Tat & Stag Hunt'
        : isSys2
        ? '2 min · Keystone, Bullwhip, Commons & Meadows'
        : isSys
        ? '2 min · Iceberg, Bottlenecks & Leverage'
        : isSO2
        ? '2 min · Goodhart, Type 1/2 Doors & Pre-Mortem'
        : isSO
        ? '2 min · 3-Row Chain & 10-10-10'
        : isFP2
        ? '2 min · F/R/H/G, Goal Staircase & 35% Chain'
        : '2 min · Interactive clay blocks';
    } else if (doneCount < total) {
      els.startTodayLabel.textContent = `Continue stone ${nextSession.step}`;
      els.heroMetaNote.textContent = isGT2
        ? `${doneCount} of ${total} complete · Game Theory Part 2 Mastery`
        : isGT
        ? `${doneCount} of ${total} complete · Nash, Repeated Games & Stag Hunt`
        : isSys2
        ? `${doneCount} of ${total} complete · Systems Part 2 Mastery`
        : isSys
        ? `${doneCount} of ${total} complete · Iceberg, Bottlenecks & Leverage`
        : isSO2
        ? `${doneCount} of ${total} complete · Second-Order Part 2 Mastery`
        : isSO
        ? `${doneCount} of ${total} complete · 3-Row Chain & 10-10-10`
        : isFP2
        ? `${doneCount} of ${total} complete · Part 2 Mastery`
        : `${doneCount} of ${total} complete · 2 min`;
    } else {
      els.startTodayLabel.textContent = 'Replay any session';
      els.heroMetaNote.textContent = isGT2
        ? 'All 5 Game Theory Mastery stones complete'
        : isGT
        ? 'All 5 Game Theory Part 1 stones complete'
        : isSys2
        ? 'All 5 Systems Mastery stones complete'
        : isSys
        ? 'All 5 Systems Part 1 stones complete'
        : isSO2
        ? 'All 5 Second-Order Mastery stones complete'
        : isSO
        ? 'All 5 Second-Order Part 1 stones complete'
        : isFP2
        ? 'All 5 First Principles Mastery stones complete'
        : 'All 5 Part 1 stones unlocked';
    }
  }

  function renderLearningPath() {
    const isFP = state.activeTopic === 'first-principles';
    const isFP2 = isFpPart2Active();
    const isSO = state.activeTopic === 'second-order';
    const isSO2 = isSoPart2Active();
    const isSys = state.activeTopic === 'systems-thinking';
    const isSys2 = isSysPart2Active();
    const isGT = state.activeTopic === 'game-theory';
    const isGT2 = isGtPart2Active();
    const sessions = getActiveSessions();
    const doneList = getCompletedList();
    const activeSession = getNextUnfinishedSession();
    const allDone = doneList.length >= sessions.length;

    els.pathHeading.textContent = isGT2
      ? 'Game Theory · Part 2 Path'
      : isGT
      ? 'Game Theory Path'
      : isSys2
      ? 'Systems Thinking · Part 2 Path'
      : isSys
      ? 'Systems Thinking Path'
      : isSO2
      ? 'Second-Order · Part 2 Path'
      : isSO
      ? 'Second-Order Thinking Path'
      : isFP2
      ? 'First Principles · Part 2 Path'
      : 'First Principles Path';
    els.pathSub.textContent = isGT2
      ? 'Five high-stakes classics—Signalling, Burning the Boats, Winner’s Curse, Free Riders, and Keynes’s Beauty Contest.'
      : isGT
      ? 'Five everyday strategic games—Zero-Sum pies, Nash traps, Repeated trust, Tit for Tat, and Stag Hunt leaps.'
      : isSys2
      ? 'Five iconic systems dynamics classics—from Yellowstone’s wolves and MIT’s Beer Game to Shared Commons and Meadows’s Leverage Ladder.'
      : isSys
      ? 'Five repeating patterns from work and home. Tap a stone to dive below the surface and find the leverage point.'
      : isSO2
      ? 'Five deep second-order traps—Haifa’s daycare fine, Goodhart’s quota, Type 1 vs. Type 2 doors, Chesterton’s Fence, and Gary Klein’s Pre-Mortem.'
      : isSO
      ? 'Five real choices from work and home. Tap a stone to map the 1st, 2nd, and 3rd ripples.'
      : isFP2
      ? 'Five classic breakthroughs from aviation, shipping, sport, Toyota, and spaceflight. Tap a stone to sharpen your reasoning.'
      : 'Five real moments from work and home. Tap a stone to peel borrowed rules from plain facts.';

    els.pathNodes.innerHTML = '';

    sessions.forEach((session, index) => {
      const isDone = doneList.includes(session.id);
      const isActive = !allDone && activeSession.id === session.id;
      const pos = index % 2 === 0 ? 'left' : 'right';

      const li = document.createElement('li');
      li.className = 'path-row';
      li.dataset.pos = pos;

      const stoneStateClass = isDone ? 'is-done' : isActive ? 'is-active' : 'is-open';
      const domainClass = session.domain === 'Personal' ? 'is-personal' : '';

      li.innerHTML = `
        <div class="stone-anchor">
          ${isActive ? '<span class="stone-halo" aria-hidden="true"></span>' : ''}
          <button
            type="button"
            class="stone-btn ${stoneStateClass}"
            data-session-id="${session.id}"
            aria-label="Step ${session.step}: ${session.title} (${session.domain}: ${session.scenario})${isDone ? ', completed' : isActive ? ', next up' : ''}"
          >
            ${getStoneIconSvg(session.icon)}
            ${isDone ? `<span class="stone-star-badge" aria-hidden="true">${STAR_BADGE_SVG}</span>` : ''}
          </button>
        </div>

        <button
          type="button"
          class="stone-card ${isActive ? 'is-active-card' : ''}"
          data-session-id="${session.id}"
        >
          <div class="stone-card-top">
            <span class="stone-step-num">Stone ${session.step}</span>
            <span class="context-chip ${domainClass}">${session.domain}</span>
            ${isDone ? '<span class="stone-done-label">Completed</span>' : ''}
          </div>
          <h3 class="stone-title"></h3>
          <p class="stone-scenario"></p>
        </button>
      `;

      li.querySelector('.stone-title').textContent = session.title;
      li.querySelector('.stone-scenario').textContent = `${session.scenario} — ${session.hook}`;
      els.pathNodes.appendChild(li);
    });

    // Bottom Portal Stone
    if (isFP && !isFP2) {
      const unlocked = isFp2Unlocked();
      els.portalTitle.textContent = 'First Principles · Part 2: Mastery';
      els.portalBtn.classList.toggle('is-unlocked', unlocked);
      setSvgHidden(els.portalLockIcon, unlocked);
      setSvgHidden(els.portalStarIcon, !unlocked);
      els.portalDesc.textContent = unlocked
        ? 'Unlocked — Wright Brothers, McLean, Fosbury, Ohno, Feynman & the Breakdown'
        : `Unlocks after all ${FP_SESSIONS.length} Part 1 stones — or preview now`;
      els.portalPill.textContent = unlocked ? 'Open' : `${state.completedIds.length} / ${FP_SESSIONS.length}`;
    } else if (isFP2) {
      const unlocked = isSecondOrderUnlocked();
      els.portalTitle.textContent = 'Second-Order Thinking';
      els.portalBtn.classList.toggle('is-unlocked', unlocked);
      setSvgHidden(els.portalLockIcon, unlocked);
      setSvgHidden(els.portalStarIcon, !unlocked);
      els.portalDesc.textContent = unlocked
        ? 'Unlocked — trace 2nd and 3rd ripples across 5 stones'
        : `Unlocks after all ${FP_SESSIONS.length} First Principles stones — or preview now`;
      els.portalPill.textContent = unlocked ? 'Open' : `${state.completedIds.length} / ${FP_SESSIONS.length}`;
    } else if (isSO && !isSO2) {
      const unlocked = isSo2Unlocked();
      els.portalTitle.textContent = 'Second-Order · Part 2: Mastery';
      els.portalBtn.classList.toggle('is-unlocked', unlocked);
      setSvgHidden(els.portalLockIcon, unlocked);
      setSvgHidden(els.portalStarIcon, !unlocked);
      els.portalDesc.textContent = unlocked
        ? 'Unlocked — Haifa fine, Goodhart’s Law, Type 1/2 Doors, Chesterton’s Fence & Pre-Mortems'
        : `Unlocks after all ${SO_SESSIONS.length} Part 1 stones — or preview now`;
      els.portalPill.textContent = unlocked ? 'Open' : `${state.completedSecondOrderIds.length} / ${SO_SESSIONS.length}`;
    } else if (isSO2) {
      const unlocked = isSystemsUnlocked();
      els.portalTitle.textContent = 'Systems Thinking';
      els.portalBtn.classList.toggle('is-unlocked', unlocked);
      setSvgHidden(els.portalLockIcon, unlocked);
      setSvgHidden(els.portalStarIcon, !unlocked);
      els.portalDesc.textContent = unlocked
        ? 'Unlocked — spot hidden loops, bottlenecks, and leverage points'
        : `Unlocks after all ${SO_SESSIONS.length} Second-Order stones — or preview now`;
      els.portalPill.textContent = unlocked ? 'Open' : `${state.completedSecondOrderIds.length} / ${SO_SESSIONS.length}`;
    } else if (isSys && !isSys2) {
      const unlocked = isSys2Unlocked();
      els.portalTitle.textContent = 'Systems Thinking · Part 2: Mastery';
      els.portalBtn.classList.toggle('is-unlocked', unlocked);
      setSvgHidden(els.portalLockIcon, unlocked);
      setSvgHidden(els.portalStarIcon, !unlocked);
      els.portalDesc.textContent = unlocked
        ? 'Unlocked — Yellowstone wolves, Beer Game bullwhip, Shifting the Burden, Commons & Meadows'
        : `Unlocks after all ${SYS_SESSIONS.length} Part 1 stones — or preview now`;
      els.portalPill.textContent = unlocked ? 'Open' : `${state.completedSystemsIds.length} / ${SYS_SESSIONS.length}`;
    } else if (isSys2) {
      const unlocked = isGameTheoryUnlocked();
      els.portalTitle.textContent = 'Game Theory';
      els.portalBtn.classList.toggle('is-unlocked', unlocked);
      setSvgHidden(els.portalLockIcon, unlocked);
      setSvgHidden(els.portalStarIcon, !unlocked);
      els.portalDesc.textContent = unlocked
        ? 'Unlocked — read incentives, Nash traps, Tit for Tat, and Stag Hunts'
        : `Unlocks after all ${SYS_SESSIONS.length} Systems stones — or preview now`;
      els.portalPill.textContent = unlocked ? 'Open' : `${state.completedSystemsIds.length} / ${SYS_SESSIONS.length}`;
    } else if (isGT && !isGT2) {
      const unlocked = isGt2Unlocked();
      els.portalTitle.textContent = 'Game Theory · Part 2: Mastery';
      els.portalBtn.classList.toggle('is-unlocked', unlocked);
      setSvgHidden(els.portalLockIcon, unlocked);
      setSvgHidden(els.portalStarIcon, !unlocked);
      els.portalDesc.textContent = unlocked
        ? 'Unlocked — Signalling, Burning the Boats, Winner’s Curse, Free Riders & Beauty Contest'
        : `Unlocks after all ${GT_SESSIONS.length} Part 1 stones — or preview now`;
      els.portalPill.textContent = unlocked ? 'Open' : `${state.completedGameTheoryIds.length} / ${GT_SESSIONS.length}`;
    } else {
      els.portalTitle.textContent = 'Inversion';
      els.portalBtn.classList.toggle('is-unlocked', allDone);
      setSvgHidden(els.portalLockIcon, allDone);
      setSvgHidden(els.portalStarIcon, !allDone);
      els.portalDesc.textContent = allDone
        ? 'Ready to preview — flip hard problems backwards'
        : `Unlocks after all ${GT2_SESSIONS.length} Game Theory Mastery stones`;
      els.portalPill.textContent = allDone ? 'Unlocked' : `${state.completedGt2Ids.length} / ${GT2_SESSIONS.length}`;
    }

    requestAnimationFrame(drawWindingCurve);
  }

  function drawWindingCurve() {
    const stageRect = els.windingStage.getBoundingClientRect();
    if (!stageRect.width || !stageRect.height) return;

    const stoneEls = Array.from(els.pathNodes.querySelectorAll('.stone-btn'));
    if (stoneEls.length === 0) return;

    const points = stoneEls.map((el) => {
      const r = el.getBoundingClientRect();
      return {
        x: r.left + r.width / 2 - stageRect.left,
        y: r.top + r.height / 2 - stageRect.top
      };
    });

    const portalRect = els.portalBtn.getBoundingClientRect();
    if (portalRect.width) {
      points.push({
        x: portalRect.left + portalRect.width / 2 - stageRect.left,
        y: portalRect.top + 14 - stageRect.top
      });
    }

    let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const midY = (p0.y + p1.y) / 2;
      d += ` C ${p0.x.toFixed(1)} ${midY.toFixed(1)}, ${p1.x.toFixed(1)} ${midY.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }

    els.windingSvg.setAttribute('viewBox', `0 0 ${stageRect.width.toFixed(0)} ${stageRect.height.toFixed(0)}`);
    els.trailShadow.setAttribute('d', d);
    els.trailBase.setAttribute('d', d);
    els.trailProgress.setAttribute('d', d);

    const totalLength = els.trailBase.getTotalLength();
    const sessions = getActiveSessions();
    const doneList = getCompletedList();
    const progressRatio = doneList.length / sessions.length;
    els.trailProgress.style.strokeDasharray = String(totalLength.toFixed(1));
    els.trailProgress.style.strokeDashoffset = String((totalLength * (1 - progressRatio)).toFixed(1));
  }

  function renderApplySection() {
    const isFP2 = isFpPart2Active();
    const isSO = state.activeTopic === 'second-order';
    const isSO2 = isSoPart2Active();
    const isSys = state.activeTopic === 'systems-thinking';
    const isSys2 = isSysPart2Active();
    const isGT = state.activeTopic === 'game-theory';
    const isGT2 = isGtPart2Active();
    if (isGT2) {
      els.applyHeading.textContent = 'Design a Strategic Mechanism';
      els.applyLead.textContent =
        'Replace cheap talk, bidding-war overpayment, free-riding, or crowd hype with a hard costly signal, burned boat, walk-away cap, or turnstile.';
      els.applyWorkLabel.textContent = 'Design a work mechanism';
      els.applyPersonalLabel.textContent = 'Design a personal mechanism';
      els.savedPeelsTitle.textContent = 'Your saved Strategic Mechanisms';
    } else if (isGT) {
      els.applyHeading.textContent = 'Map Your Strategic Game';
      els.applyLead.textContent =
        'Bring a real negotiation, team standoff, or trust leap. Read both sides’ real incentives—then change the payoffs instead of arguing louder.';
      els.applyWorkLabel.textContent = 'Map a work game';
      els.applyPersonalLabel.textContent = 'Map a personal game';
      els.savedPeelsTitle.textContent = 'Your saved Game Playbooks';
    } else if (isSys2) {
      els.applyHeading.textContent = 'Build a System Architecture Blueprint';
      els.applyLead.textContent =
        'Diagnose a chronic repeating archetype, locate its keystone node and hidden delay, pick a high Meadows lever, and lock in deliberate slack.';
      els.applyWorkLabel.textContent = 'Blueprint a work system';
      els.applyPersonalLabel.textContent = 'Blueprint a personal system';
      els.savedPeelsTitle.textContent = 'Your saved System Blueprints';
    } else if (isSys) {
      els.applyHeading.textContent = 'Redesign a repeating system';
      els.applyLead.textContent =
        'Bring one problem that keeps coming back at work or home. Map its inflows, outflows, and bottleneck—then pick a stronger leverage level.';
      els.applyWorkLabel.textContent = 'Fix a work system';
      els.applyPersonalLabel.textContent = 'Fix a personal system';
      els.savedPeelsTitle.textContent = 'Your saved system redesigns';
    } else if (isSO2) {
      els.applyHeading.textContent = 'Build a Decision Pre-Mortem Brief';
      els.applyLead.textContent =
        'Classify your decision’s door reversibility, map stakeholder reactions and Goodhart counter-metrics, and write a 12-month pre-mortem with a tripwire.';
      els.applyWorkLabel.textContent = 'Stress-test a work decision';
      els.applyPersonalLabel.textContent = 'Stress-test a personal decision';
      els.savedPeelsTitle.textContent = 'Your saved Decision Briefs';
    } else if (isSO) {
      els.applyHeading.textContent = 'Map your own decision';
      els.applyLead.textContent =
        'Test one real choice from work or home. Trace three rows of ripples and check how it feels in 10 minutes, 10 months, and 10 years.';
      els.applyWorkLabel.textContent = 'Map a work decision';
      els.applyPersonalLabel.textContent = 'Map a personal decision';
      els.savedPeelsTitle.textContent = 'Your saved ripple chains';
    } else if (isFP2) {
      els.applyHeading.textContent = 'Build your One-Page Breakdown';
      els.applyLead.textContent =
        'Take one real goal you nearly gave up on. Strip the solution from your goal, mark beliefs F/R/H/G, compare costs, and design one small test.';
      els.applyWorkLabel.textContent = 'Break down a work goal';
      els.applyPersonalLabel.textContent = 'Break down a personal goal';
      els.savedPeelsTitle.textContent = 'Your saved One-Page Breakdowns';
    } else {
      els.applyHeading.textContent = 'Apply to your own week';
      els.applyLead.textContent =
        'Bring one real stuck decision from your calendar or home life. Peel two borrowed rules and lock one simple move in under two minutes.';
      els.applyWorkLabel.textContent = 'Peel a work problem';
      els.applyPersonalLabel.textContent = 'Peel a personal problem';
      els.savedPeelsTitle.textContent = 'Your saved ground truths';
    }

    renderSavedItems();
  }

  function renderSavedItems() {
    const isFP2 = isFpPart2Active();
    const isSO = state.activeTopic === 'second-order';
    const isSO2 = isSoPart2Active();
    const isSys = state.activeTopic === 'systems-thinking';
    const isSys2 = isSysPart2Active();
    const isGT = state.activeTopic === 'game-theory';
    const isGT2 = isGtPart2Active();
    const items = isGT2
      ? state.savedGt2Mechanisms
      : isGT
      ? state.savedGtPlaybooks
      : isSys2
      ? state.savedSys2Blueprints
      : isSys
      ? state.savedSystems
      : isSO2
      ? state.savedSo2Maps
      : isSO
      ? state.savedChains
      : isFP2
      ? state.savedBreakdowns
      : state.savedPeels;

    els.savedPeels.hidden = items.length === 0;
    els.savedCount.textContent = `${items.length} saved`;
    els.savedList.innerHTML = '';

    items.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'saved-item';

      const main = document.createElement('div');
      main.className = 'saved-item-main';

      const top = document.createElement('div');
      top.className = 'saved-item-top';

      const chip = document.createElement('span');
      chip.className = `context-chip ${item.mode === 'personal' ? 'is-personal' : ''}`;
      chip.textContent = item.mode === 'personal' ? 'Personal' : 'Work';

      const moveEl = document.createElement('span');
      moveEl.className = 'saved-item-move';
      moveEl.textContent = item.move;

      top.append(chip, moveEl);

      const subEl = document.createElement('span');
      subEl.className = 'saved-item-fact';
      if (isGT2) {
        subEl.textContent = `${item.mech}${item.cap ? ` · Cap: ${item.cap}` : ''}`;
      } else if (isGT) {
        subEl.textContent = `${item.gameType}${item.firstStep ? ` · First step: ${item.firstStep}` : ''}`;
      } else if (isSys2) {
        subEl.textContent = `${item.archetype} · Lever: ${item.lever}${item.slack ? ` · Slack: ${item.slack}` : ''}`;
      } else if (isSys) {
        subEl.textContent = `${item.level} · Stock: ${item.stock} · Stuck at: ${item.bottleneck}`;
      } else if (isSO2) {
        subEl.textContent = `${item.door}${item.tripwire ? ` · Tripwire: ${item.tripwire}` : ''}`;
      } else if (isSO) {
        const valTag = item.val3 === '+' ? '+' : '-';
        subEl.textContent = `Row 3 (${valTag}): ${item.row3}${item.h10y ? ` · 10y: ${item.h10y}` : ''}`;
      } else if (isFP2) {
        subEl.textContent = `Goal: ${item.goal}${item.test ? ` · Small test: ${item.test}` : ''}`;
      } else {
        subEl.textContent = `Ground truth: ${item.fact}${item.test ? ` · Test: ${item.test}` : ''}`;
      }

      main.append(top, subEl);

      const actions = document.createElement('div');
      actions.className = 'saved-item-actions';

      const copyLabel = isGT2
        ? 'Copy Mechanism'
        : isGT
        ? 'Copy Playbook'
        : isSys2
        ? 'Copy Blueprint'
        : isSO2
        ? 'Copy Brief'
        : isFP2
        ? 'Copy Page'
        : 'Copy';
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'saved-copy-btn';
      copyBtn.textContent = copyLabel;
      copyBtn.setAttribute('aria-label', `Copy saved item: ${item.move}`);
      copyBtn.addEventListener('click', () => {
        const summary = isGT2
          ? [
              `STRATEGIC MECHANISM (${item.date || ''})`,
              `Situation: ${item.situation}`,
              `Lens: ${item.mech}`,
              `Trap exposed: ${item.trap}`,
              `Hidden ground truth: ${item.truth}`,
              `Hard mechanism: ${item.move}`,
              `Walk-away cap / trigger: ${item.cap}`
            ]
              .filter(Boolean)
              .join('\n')
          : isGT
          ? [
              `GAME THEORY PLAYBOOK (${item.date || ''})`,
              `Situation: ${item.situation}`,
              `Game pattern: ${item.gameType}`,
              `Other player’s goal: ${item.player}`,
              `Incentive trap: ${item.trap}`,
              `Game-changing move: ${item.move}`,
              `First step this week: ${item.firstStep}`
            ]
              .filter(Boolean)
              .join('\n')
          : isSys2
          ? [
              `SYSTEM ARCHITECTURE BLUEPRINT (${item.date || ''})`,
              `Repeating pattern: ${item.problem}`,
              `Archetype: ${item.archetype}`,
              `Keystone node: ${item.keystone}`,
              item.delay ? `Hidden delay: ${item.delay}` : '',
              `Missing info flow: ${item.infoflow}`,
              `Meadows lever (${item.lever}): ${item.move}`,
              `Deliberate slack: ${item.slack}`
            ]
              .filter(Boolean)
              .join('\n')
          : isSys
          ? [
              `Repeating problem: ${item.problem}`,
              `Stock: ${item.stock}`,
              item.inflow ? `Inflow: ${item.inflow}` : '',
              `Outflow/Loop: ${item.outflow}`,
              `Bottleneck: ${item.bottleneck}`,
              `Leverage (${item.level}): ${item.move}`
            ]
              .filter(Boolean)
              .join(' | ')
          : isSO2
          ? [
              `DECISION PRE-MORTEM BRIEF (${item.date || ''})`,
              `Decision: ${item.decision}`,
              `Reversibility: ${item.door}`,
              `Row 2 reaction: ${item.reaction}`,
              item.gaming ? `Gaming / norm risk: ${item.gaming}` : '',
              `Counter-metric guardrail: ${item.guardrail}`,
              item.premortem ? `12-month pre-mortem: ${item.premortem}` : '',
              `Upgraded move / trial: ${item.move}`,
              `Pre-committed tripwire: ${item.tripwire}`
            ]
              .filter(Boolean)
              .join('\n')
          : isSO
          ? [
              `Decision: ${item.decision}`,
              `1st (${item.val1}): ${item.row1}`,
              item.row2 ? `2nd (${item.val2}): ${item.row2}` : '',
              `3rd (${item.val3}): ${item.row3}`,
              item.h10y ? `10-year check: ${item.h10y}` : '',
              `Second-Order Move: ${item.move}`
            ]
              .filter(Boolean)
              .join(' | ')
          : isFP2
          ? [
              `ONE-PAGE BREAKDOWN (${item.date || ''})`,
              `Problem: ${item.problem}`,
              `Goal (no solution): ${item.goal}`,
              `Beliefs: ${(Array.isArray(item.beliefs) ? item.beliefs : [])
                .filter((b) => b && typeof b === 'object')
                .map((b) => `[${b.tag || 'habit'}] ${b.text || ''}`)
                .join(' ; ')}`,
              item.stdCost || item.minCost ? `Cost gap: Standard (${item.stdCost || '—'}) vs. Smallest (${item.minCost || '—'})` : '',
              `Chosen route: ${item.move}`,
              item.stdRight ? `What standard gets right: ${item.stdRight}` : '',
              `Small test: ${item.test}`,
              item.goIf ? `Go ahead if: ${item.goIf}` : '',
              item.dropIf ? `Drop route if: ${item.dropIf}` : ''
            ]
              .filter(Boolean)
              .join('\n')
          : [
              item.problem ? `Problem: ${item.problem}` : '',
              `Plain fact: ${item.fact}`,
              `Minimum move: ${item.move}`,
              item.test ? `Cheap test: ${item.test}` : ''
            ]
              .filter(Boolean)
              .join(' | ');
        copyPlainText(summary, () => {
          sfx.lock();
          copyBtn.textContent = 'Copied';
          window.setTimeout(() => {
            copyBtn.textContent = copyLabel;
          }, 1800);
        });
      });
      actions.appendChild(copyBtn);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'saved-delete-btn';
      delBtn.textContent = 'Remove';
      delBtn.setAttribute('aria-label', `Remove saved item: ${item.move}`);
      delBtn.addEventListener('click', () => {
        const deletedKind = isGT2
          ? 'savedGt2Mechanisms'
          : isGT
          ? 'savedGtPlaybooks'
          : isSys2
          ? 'savedSys2Blueprints'
          : isSys
          ? 'savedSystems'
          : isSO2
          ? 'savedSo2Maps'
          : isSO
          ? 'savedChains'
          : isFP2
          ? 'savedBreakdowns'
          : 'savedPeels';
        if (isGT2) {
          state.savedGt2Mechanisms = state.savedGt2Mechanisms.filter((m) => m.id !== item.id);
        } else if (isGT) {
          state.savedGtPlaybooks = state.savedGtPlaybooks.filter((p) => p.id !== item.id);
        } else if (isSys2) {
          state.savedSys2Blueprints = state.savedSys2Blueprints.filter((b) => b.id !== item.id);
        } else if (isSys) {
          state.savedSystems = state.savedSystems.filter((s) => s.id !== item.id);
        } else if (isSO2) {
          state.savedSo2Maps = state.savedSo2Maps.filter((m) => m.id !== item.id);
        } else if (isSO) {
          state.savedChains = state.savedChains.filter((c) => c.id !== item.id);
        } else if (isFP2) {
          state.savedBreakdowns = state.savedBreakdowns.filter((b) => b.id !== item.id);
        } else {
          state.savedPeels = state.savedPeels.filter((p) => p.id !== item.id);
        }
        saveState();
        syncWorkbenchDelete(deletedKind, item.id);
        renderSavedItems();
      });

      actions.appendChild(delBtn);
      li.append(main, actions);
      els.savedList.appendChild(li);
    });
  }

  let activeGuideFilter = 'all';
  let guideSearchQuery = '';
  let guideExpanded = false;
  let guideSpotlightRevealed = false;
  const guideSpotlightIdxByTopic = {};
  const flippedRuleKeys = new Set();

  const GUIDE_STAGE_BY_CAT = {
    spot: '1',
    check: '1',
    traps: '1',
    incentives: '1',
    see: '1',
    archetypes: '1',
    readgame: '1',
    signals: '1',
    dig: '2',
    strip: '2',
    time: '2',
    doors: '2',
    loops: '2',
    dynamics: '2',
    trust: '2',
    auctions: '2',
    rebuild: '3',
    test: '3',
    cases: '3',
    horizon: '3',
    leverage: '3',
    meadows: '3',
    payoffs: '3',
    crowds: '3'
  };

  function getActiveGuideBundle() {
    const isFP2 = isFpPart2Active();
    const isSO = state.activeTopic === 'second-order';
    const isSO2 = isSoPart2Active();
    const isSys = state.activeTopic === 'systems-thinking';
    const isSys2 = isSysPart2Active();
    const isGT = state.activeTopic === 'game-theory';
    const isGT2 = isGtPart2Active();
    return {
      topic: isGT2
        ? 'game-theory-part-2'
        : isSys2
        ? 'systems-thinking-part-2'
        : isSO2
        ? 'second-order-part-2'
        : isFP2
        ? 'first-principles-part-2'
        : state.activeTopic,
      topicLabel: isGT2
        ? 'Game Theory · Part 2'
        : isGT
        ? 'Game Theory'
        : isSys2
        ? 'Systems · Part 2'
        : isSys
        ? 'Systems Thinking'
        : isSO2
        ? 'Second-Order · Part 2'
        : isSO
        ? 'Second-Order'
        : isFP2
        ? 'First Principles · Part 2'
        : 'First Principles',
      artSrc: isGT2
        ? './assets/sunlit-gt2-hero.jpg'
        : isGT
        ? './assets/sunlit-gt-hero.jpg'
        : isSys2
        ? './assets/sunlit-sys2-hero.jpg'
        : isSys
        ? './assets/sunlit-systems-hero.jpg'
        : isSO2
        ? './assets/sunlit-so2-hero.jpg'
        : isSO
        ? './assets/sunlit-second-order-hero.jpg'
        : isFP2
        ? './assets/sunlit-fp2-hero.jpg'
        : './assets/sunlit-hero.jpg',
      filters: isGT2
        ? GT2_FIELD_GUIDE_FILTERS
        : isGT
        ? GT_FIELD_GUIDE_FILTERS
        : isSys2
        ? SYS2_FIELD_GUIDE_FILTERS
        : isSys
        ? SYS_FIELD_GUIDE_FILTERS
        : isSO2
        ? SO2_FIELD_GUIDE_FILTERS
        : isSO
        ? SO_FIELD_GUIDE_FILTERS
        : isFP2
        ? FP2_FIELD_GUIDE_FILTERS
        : FP_FIELD_GUIDE_FILTERS,
      rules: isGT2
        ? GT2_FIELD_GUIDE_RULES
        : isGT
        ? GT_FIELD_GUIDE_RULES
        : isSys2
        ? SYS2_FIELD_GUIDE_RULES
        : isSys
        ? SYS_FIELD_GUIDE_RULES
        : isSO2
        ? SO2_FIELD_GUIDE_RULES
        : isSO
        ? SO_FIELD_GUIDE_RULES
        : isFP2
        ? FP2_FIELD_GUIDE_RULES
        : FP_FIELD_GUIDE_RULES
    };
  }

  function makeRuleKey(topic, num) {
    return `${topic}:${num}`;
  }

  function isRuleSaved(key) {
    return state.savedRules.includes(key);
  }

  function isRuleUsed(key) {
    return state.usedRules.includes(key);
  }

  function toggleRuleSaved(key) {
    const idx = state.savedRules.indexOf(key);
    if (idx >= 0) {
      state.savedRules.splice(idx, 1);
      sfx.click();
    } else {
      state.savedRules.push(key);
      sfx.lock();
    }
    saveState();
    renderFieldGuide();
  }

  function toggleRuleUsed(key) {
    const idx = state.usedRules.indexOf(key);
    if (idx >= 0) {
      state.usedRules.splice(idx, 1);
      sfx.click();
    } else {
      state.usedRules.push(key);
      recordActivityToday();
      sfx.lock();
    }
    saveState();
    renderHeaderAndHero();
    renderFieldGuide();
  }

  function getSpotlightRule(bundle) {
    if (typeof guideSpotlightIdxByTopic[bundle.topic] !== 'number') {
      const seed = (new Date().getDate() + bundle.topic.length) % bundle.rules.length;
      guideSpotlightIdxByTopic[bundle.topic] = seed;
    }
    const idx = guideSpotlightIdxByTopic[bundle.topic] % bundle.rules.length;
    return bundle.rules[idx] || bundle.rules[0];
  }

  function shuffleSpotlightRule() {
    const bundle = getActiveGuideBundle();
    const cur = guideSpotlightIdxByTopic[bundle.topic] ?? 0;
    let next = Math.floor(Math.random() * bundle.rules.length);
    if (bundle.rules.length > 1 && next === cur) {
      next = (cur + 1) % bundle.rules.length;
    }
    guideSpotlightIdxByTopic[bundle.topic] = next;
    guideSpotlightRevealed = false;
    sfx.click();
    if (els.guideSpotlight) {
      els.guideSpotlight.classList.add('is-shuffling');
      window.setTimeout(() => {
        els.guideSpotlight.classList.remove('is-shuffling');
      }, 220);
    }
    renderGuideSpotlight(bundle);
  }

  function renderGuideSpotlight(bundle) {
    if (!els.guideSpotlight) return;
    const item = getSpotlightRule(bundle);
    const key = makeRuleKey(bundle.topic, item.num);
    const stage = GUIDE_STAGE_BY_CAT[item.cat] || '1';
    const saved = isRuleSaved(key);
    const used = isRuleUsed(key);

    els.guideSpotlight.dataset.stage = stage;
    els.spotlightKickerText.textContent = `Pocket Card · #${item.num}`;
    els.spotlightCat.textContent = item.catLabel;
    els.spotlightTitle.textContent = item.title;
    els.spotlightExample.textContent = item.example;

    els.spotlightRuleText.innerHTML = '';
    const strong = document.createElement('strong');
    strong.textContent = 'Cairn Rule: ';
    els.spotlightRuleText.append(strong, document.createTextNode(item.rule));

    els.spotlightRevealBtn.hidden = guideSpotlightRevealed;
    els.spotlightRevealBtn.setAttribute('aria-expanded', String(guideSpotlightRevealed));
    els.spotlightRulePanel.hidden = !guideSpotlightRevealed;

    els.spotlightSaveBtn.setAttribute('aria-pressed', String(saved));
    els.spotlightSaveLabel.textContent = saved ? 'Saved in pocket' : 'Save to pocket';

    els.spotlightUsedBtn.setAttribute('aria-pressed', String(used));
    els.spotlightUsedLabel.textContent = used ? 'Used' : 'Used this';

    els.spotlightShareBtn.classList.remove('is-done');
    els.spotlightShareLabel.textContent = 'Share card';
  }

  function createSvgIcon(pathD, className, strokeWidth = '1.8', viewBox = '0 0 16 16') {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', className);
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', pathD);
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', strokeWidth);
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
    return svg;
  }

  const shareBtnResetTimers = new WeakMap();

  function truncateCanvasLine(ctx, text, maxWidth) {
    if (ctx.measureText(text).width <= maxWidth) return text;
    let trimmed = text.trim();
    while (trimmed.length > 1 && ctx.measureText(`${trimmed}…`).width > maxWidth) {
      trimmed = trimmed.slice(0, -1).trimEnd();
    }
    return `${trimmed}…`;
  }

  function shareRuleCard(item, bundle, triggerBtn, labelEl) {
    sfx.lock();
    const quoteText = `Cairn (${bundle.topicLabel} · Rule #${item.num}): ${item.title} — “${item.rule}”`;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(quoteText).catch(() => {});
    }

    const markButtonSaved = () => {
      if (!triggerBtn || !labelEl) return;
      if (!triggerBtn.dataset.defaultLabel) {
        triggerBtn.dataset.defaultLabel = labelEl.textContent || 'Share';
      }
      const prevTimer = shareBtnResetTimers.get(triggerBtn);
      if (prevTimer) {
        window.clearTimeout(prevTimer);
      }
      triggerBtn.classList.add('is-done');
      labelEl.textContent = 'Card saved!';
      const nextTimer = window.setTimeout(() => {
        shareBtnResetTimers.delete(triggerBtn);
        triggerBtn.classList.remove('is-done');
        labelEl.textContent = triggerBtn.dataset.defaultLabel || 'Share';
      }, 2000);
      shareBtnResetTimers.set(triggerBtn, nextTimer);
    };

    const finalizePng = (loadedImg) => {
      const W = 1080;
      const H = 1080;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#FFF8F0';
      ctx.fillRect(0, 0, W, H);

      const pad = 48;
      const cardW = W - pad * 2;
      const cardH = H - pad * 2;
      const contentMaxW = cardW - 96;
      ctx.save();
      ctx.shadowColor = 'rgba(92, 58, 26, 0.14)';
      ctx.shadowBlur = 40;
      ctx.shadowOffsetY = 18;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(pad, pad, cardW, cardH, 40);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(pad, pad, cardW, cardH, 40);
      ctx.clip();

      const artH = 330;
      if (loadedImg && loadedImg.naturalWidth > 0) {
        const imgRatio = loadedImg.naturalWidth / loadedImg.naturalHeight;
        const boxRatio = cardW / artH;
        let sx = 0;
        let sy = 0;
        let sw = loadedImg.naturalWidth;
        let sh = loadedImg.naturalHeight;
        if (imgRatio > boxRatio) {
          sw = loadedImg.naturalHeight * boxRatio;
          sx = (loadedImg.naturalWidth - sw) / 2;
        } else {
          sh = loadedImg.naturalWidth / boxRatio;
          sy = (loadedImg.naturalHeight - sh) * 0.54;
        }
        ctx.drawImage(loadedImg, sx, sy, sw, sh, pad, pad, cardW, artH);
      } else if (isSystemsModule(bundle.topic)) {
        drawSystemsLoopArt(ctx, pad, pad, cardW, artH);
      } else if (isSecondOrderModule(bundle.topic)) {
        drawSecondOrderDominoArt(ctx, pad, pad, cardW, artH);
      } else {
        drawFallbackClayArt(ctx, pad, pad, cardW, artH);
      }

      const pillText = `${bundle.topicLabel} · Rule #${item.num}`;
      ctx.font = '700 24px -apple-system, BlinkMacSystemFont, "SF Pro Rounded", system-ui, sans-serif';
      const pillW = ctx.measureText(pillText).width + 44;
      ctx.fillStyle = 'rgba(255, 248, 240, 0.94)';
      ctx.beginPath();
      ctx.roundRect(pad + 32, pad + 30, pillW, 48, 24);
      ctx.fill();
      ctx.fillStyle = '#156645';
      ctx.textBaseline = 'middle';
      ctx.fillText(pillText, pad + 54, pad + 55);

      ctx.textBaseline = 'top';
      ctx.fillStyle = '#9A3F0E';
      ctx.font = '800 26px -apple-system, BlinkMacSystemFont, "SF Pro Rounded", system-ui, sans-serif';
      const safeTitle = truncateCanvasLine(ctx, item.title, contentMaxW);
      ctx.fillText(safeTitle, pad + 48, pad + artH + 36, contentMaxW);

      ctx.fillStyle = '#221F1C';
      let ruleFontSize = 36;
      let ruleLineH = 46;
      ctx.font = `800 ${ruleFontSize}px -apple-system, BlinkMacSystemFont, "SF Pro Rounded", system-ui, sans-serif`;
      let ruleLines = wrapCanvasLines(ctx, `“${item.rule}”`, contentMaxW);
      if (ruleLines.length > 5) {
        ruleFontSize = 31;
        ruleLineH = 40;
        ctx.font = `800 ${ruleFontSize}px -apple-system, BlinkMacSystemFont, "SF Pro Rounded", system-ui, sans-serif`;
        ruleLines = wrapCanvasLines(ctx, `“${item.rule}”`, contentMaxW);
      }
      const visibleRuleLines = ruleLines.slice(0, 5);
      if (ruleLines.length > 5) {
        visibleRuleLines[4] = truncateCanvasLine(ctx, visibleRuleLines[4], contentMaxW);
      }
      let y = pad + artH + 82;
      visibleRuleLines.forEach((line) => {
        ctx.fillText(line, pad + 48, y, contentMaxW);
        y += ruleLineH;
      });

      const footerY = pad + cardH - 76;
      const exMaxBottom = footerY - 26;
      ctx.fillStyle = '#594E44';
      let exFontSize = 23;
      let exLineH = 32;
      ctx.font = `600 ${exFontSize}px -apple-system, BlinkMacSystemFont, "SF Pro Rounded", system-ui, sans-serif`;
      let exLines = wrapCanvasLines(ctx, item.example, contentMaxW);
      let exStartY = y + 18;
      if (exStartY + Math.min(exLines.length, 3) * exLineH > exMaxBottom) {
        exFontSize = 21;
        exLineH = 29;
        ctx.font = `600 ${exFontSize}px -apple-system, BlinkMacSystemFont, "SF Pro Rounded", system-ui, sans-serif`;
        exLines = wrapCanvasLines(ctx, item.example, contentMaxW);
        exStartY = Math.min(y + 14, exMaxBottom - Math.min(exLines.length, 3) * exLineH);
      }
      const maxExLines = Math.max(1, Math.min(3, Math.floor((exMaxBottom - exStartY) / exLineH)));
      const visibleExLines = exLines.slice(0, maxExLines);
      if (exLines.length > maxExLines) {
        visibleExLines[maxExLines - 1] = truncateCanvasLine(
          ctx,
          visibleExLines[maxExLines - 1],
          contentMaxW
        );
      }
      let exY = exStartY;
      visibleExLines.forEach((line) => {
        ctx.fillText(line, pad + 48, exY, contentMaxW);
        exY += exLineH;
      });

      ctx.strokeStyle = 'rgba(94, 67, 42, 0.14)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pad + 48, footerY - 16);
      ctx.lineTo(pad + cardW - 48, footerY - 16);
      ctx.stroke();

      ctx.font = '700 24px -apple-system, BlinkMacSystemFont, "SF Pro Rounded", system-ui, sans-serif';
      ctx.fillStyle = '#594E44';
      ctx.fillText(item.catLabel, pad + 48, footerY + 10);

      const brandLabel = 'Cairn';
      const brandW = ctx.measureText(brandLabel).width;
      ctx.fillStyle = '#9A3F0E';
      ctx.fillText(brandLabel, pad + cardW - 48 - brandW, footerY + 10);

      ctx.restore();

      try {
        const dataUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `cairn-${bundle.topic}-rule-${item.num}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        markButtonSaved();
      } catch (_err) {
        if (loadedImg !== null) {
          finalizePng(null);
          return;
        }
        // Clipboard text already copied as graceful fallback
      }
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => finalizePng(img);
    img.onerror = () => finalizePng(null);
    img.src = bundle.artSrc;
  }

  function renderFieldGuide() {
    const bundle = getActiveGuideBundle();
    const { topic, filters, rules } = bundle;
    els.fieldGuideSection.hidden = false;

    const savedForTopic = rules.filter((r) => isRuleSaved(makeRuleKey(topic, r.num)));
    const usedForTopic = rules.filter((r) => isRuleUsed(makeRuleKey(topic, r.num)));

    if (els.guideSavedStatText) {
      els.guideSavedStatText.textContent = `${savedForTopic.length} saved`;
      els.guideSavedStat.classList.toggle('has-count', savedForTopic.length > 0);
    }
    if (els.guideUsedStatText) {
      els.guideUsedStatText.textContent = `${usedForTopic.length} / ${rules.length} used`;
      els.guideUsedStat.classList.toggle('has-count', usedForTopic.length > 0);
    }

    const validFilterIds = new Set([...filters.map((f) => f.id), 'saved']);
    if (!validFilterIds.has(activeGuideFilter)) {
      activeGuideFilter = 'all';
    }

    els.guideHeading.textContent = `${rules.length}-Rule Field Guide`;
    els.guideSub.textContent =
      topic === 'game-theory-part-2'
        ? 'Mastery cards for Signalling, Burning the Boats, Winner’s Curse auctions, Free Riders, and Keynes’s Beauty Contest.'
        : topic === 'game-theory'
        ? 'Draw one card before a negotiation or trust leap, flip any card to test yourself, or pin your go-to strategy rules.'
        : topic === 'systems-thinking-part-2'
        ? 'Mastery cards for system archetypes, bullwhip delays, shared commons, and Meadows’s full leverage ladder.'
        : topic === 'systems-thinking'
        ? 'Draw one card when a problem repeats, flip any card to test yourself, or pin your go-to leverage rules.'
        : topic === 'second-order-part-2'
        ? 'Mastery cards for incentive crowd-out, Goodhart’s Law, Type 1/2 doors, Chesterton’s Fence, and pre-mortems.'
        : topic === 'second-order'
        ? 'Draw one card before a big call, flip any card to test yourself, or pin your favorite second-order checks.'
        : topic === 'first-principles-part-2'
        ? 'Mastery cards for F/R/H/G source checks, solution-free goals, real limits, and short step chains.'
        : 'Draw one card before a tough call, flip any card to test yourself, or pin your favorites to your pocket.';

    renderGuideSpotlight(bundle);

    // Filter pills (All + 3 color-coded stages + Saved pocket tab)
    els.guideFilters.innerHTML = '';
    const allTabs = [
      ...filters,
      { id: 'saved', label: 'Saved', count: savedForTopic.length }
    ];
    allTabs.forEach((f) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-pill ${activeGuideFilter === f.id ? 'is-active' : ''}`;
      btn.dataset.guideFilter = f.id;
      if (GUIDE_STAGE_BY_CAT[f.id]) {
        btn.dataset.stage = GUIDE_STAGE_BY_CAT[f.id];
      }
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(activeGuideFilter === f.id));

      if (GUIDE_STAGE_BY_CAT[f.id]) {
        const dot = document.createElement('span');
        dot.className = 'stage-dot';
        dot.setAttribute('aria-hidden', 'true');
        btn.appendChild(dot);
      } else if (f.id === 'saved') {
        btn.appendChild(
          createSvgIcon('M4 2.5h8a1 1 0 0 1 1 1v10l-5-3-5 3v-10a1 1 0 0 1 1-1z', 'icon-xs', '1.6')
        );
      }

      btn.appendChild(document.createTextNode(f.label));

      if (f.id === 'saved') {
        const countPill = document.createElement('span');
        countPill.className = 'filter-pill-count';
        countPill.textContent = String(f.count);
        btn.appendChild(countPill);
      }

      els.guideFilters.appendChild(btn);
    });

    // Apply category/saved filter + search filter
    const q = guideSearchQuery.trim().toLowerCase();
    let filtered = rules;
    if (activeGuideFilter === 'saved') {
      filtered = savedForTopic;
    } else if (activeGuideFilter !== 'all') {
      filtered = rules.filter((r) => r.cat === activeGuideFilter);
    }

    if (q) {
      filtered = filtered.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.example.toLowerCase().includes(q) ||
          r.rule.toLowerCase().includes(q) ||
          r.catLabel.toLowerCase().includes(q) ||
          r.num.includes(q)
      );
    }

    // Smart fold: show 6 cards on default "All" view without search unless expanded
    const shouldFold = activeGuideFilter === 'all' && !q && !guideExpanded && filtered.length > 6;
    const visibleRules = shouldFold ? filtered.slice(0, 6) : filtered;

    // Empty state handling
    if (filtered.length === 0) {
      els.guideGrid.innerHTML = '';
      els.guideEmpty.hidden = false;
      els.guideMoreWrap.hidden = true;
      if (activeGuideFilter === 'saved' && !q) {
        els.guideEmptyTitle.textContent = 'Your pocket deck is empty';
        els.guideEmptySub.textContent =
          'Tap the bookmark icon on any rule card to keep your favorite calls one tap away.';
        els.guideEmptyAction.textContent = 'Browse all rules';
      } else {
        els.guideEmptyTitle.textContent = `No rules match “${guideSearchQuery.trim()}”`;
        els.guideEmptySub.textContent =
          'Try a plain word like “habit”, “boss”, “price”, “delay”, or clear your search to see the full deck.';
        els.guideEmptyAction.textContent = 'Clear search';
      }
      return;
    }

    els.guideEmpty.hidden = true;

    // Sync Reveal All button state
    const allVisibleFlipped =
      visibleRules.length > 0 &&
      visibleRules.every((r) => flippedRuleKeys.has(makeRuleKey(topic, r.num)));
    if (els.guideFlipAllBtn) {
      els.guideFlipAllBtn.setAttribute('aria-pressed', String(allVisibleFlipped));
      els.guideFlipAllLabel.textContent = allVisibleFlipped ? 'Hide all' : 'Reveal all';
    }

    els.guideGrid.innerHTML = '';
    visibleRules.forEach((item) => {
      const key = makeRuleKey(topic, item.num);
      const stage = GUIDE_STAGE_BY_CAT[item.cat] || '1';
      const saved = isRuleSaved(key);
      const used = isRuleUsed(key);
      const flipped = flippedRuleKeys.has(key);

      const li = document.createElement('li');
      li.className = `rule-card${flipped ? ' is-flipped' : ''}${used ? ' is-used' : ''}`;
      li.dataset.stage = stage;
      li.dataset.ruleKey = key;

      const inner = document.createElement('div');
      inner.className = 'rule-flip-inner';

      // --- FRONT FACE ---
      const front = document.createElement('div');
      front.className = 'rule-face rule-face-front';
      front.inert = flipped;
      front.setAttribute('aria-hidden', String(flipped));

      const head = document.createElement('div');
      head.className = 'rule-card-head';

      const headLeft = document.createElement('div');
      headLeft.className = 'rule-head-left';

      const num = document.createElement('span');
      num.className = 'rule-num-pill';
      const dot = document.createElement('span');
      dot.className = 'stage-dot';
      dot.setAttribute('aria-hidden', 'true');
      num.append(dot, document.createTextNode(item.num));

      const cat = document.createElement('span');
      cat.className = 'rule-cat-tag';
      cat.textContent = item.catLabel;

      headLeft.append(num, cat);

      const headActions = document.createElement('div');
      headActions.className = 'rule-head-actions';

      if (used) {
        const usedBadge = document.createElement('span');
        usedBadge.className = 'rule-used-badge';
        usedBadge.title = 'Used in real life';
        usedBadge.appendChild(createSvgIcon('M3.5 8.5l3 3 6-6.5', 'icon-xs', '2.1'));
        headActions.appendChild(usedBadge);
      }

      const pinBtn = document.createElement('button');
      pinBtn.type = 'button';
      pinBtn.className = 'rule-pin-btn';
      pinBtn.setAttribute('aria-pressed', String(saved));
      pinBtn.setAttribute('aria-label', saved ? `Remove rule ${item.num} from pocket` : `Save rule ${item.num} to pocket`);
      pinBtn.title = saved ? 'Saved in pocket' : 'Save to pocket';
      pinBtn.appendChild(
        createSvgIcon('M4 2.5h8a1 1 0 0 1 1 1v10l-5-3-5 3v-10a1 1 0 0 1 1-1z', 'icon-xs', '1.6')
      );
      pinBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleRuleSaved(key);
      });
      headActions.appendChild(pinBtn);

      head.append(headLeft, headActions);

      const title = document.createElement('h3');
      title.className = 'rule-title';
      title.textContent = item.title;

      const ex = document.createElement('p');
      ex.className = 'rule-example';
      ex.textContent = item.example;

      const cue = document.createElement('button');
      cue.type = 'button';
      cue.className = 'rule-flip-cue';
      cue.setAttribute('aria-expanded', String(flipped));
      cue.setAttribute('aria-label', `Reveal rule ${item.num}: ${item.title}`);
      const cueText = document.createElement('span');
      cueText.textContent = 'Tap to reveal rule';
      cue.append(
        cueText,
        createSvgIcon('M13 8a5 5 0 1 1-1.5-3.5M13 3v2.5h-2.5', 'icon-xs', '1.8')
      );

      front.append(head, title, ex, cue);

      // --- BACK FACE ---
      const back = document.createElement('div');
      back.className = 'rule-face rule-face-back';
      back.inert = !flipped;
      back.setAttribute('aria-hidden', String(!flipped));

      const flipToBack = () => {
        sfx.click();
        flippedRuleKeys.add(key);
        li.classList.add('is-flipped');
        front.inert = true;
        front.setAttribute('aria-hidden', 'true');
        back.inert = false;
        back.setAttribute('aria-hidden', 'false');
        cue.setAttribute('aria-expanded', 'true');
        const allNow = visibleRules.every((r) => flippedRuleKeys.has(makeRuleKey(topic, r.num)));
        if (els.guideFlipAllBtn) {
          els.guideFlipAllBtn.setAttribute('aria-pressed', String(allNow));
          els.guideFlipAllLabel.textContent = allNow ? 'Hide all' : 'Reveal all';
        }
      };

      front.addEventListener('click', (e) => {
        if (e.target.closest('.rule-pin-btn')) return;
        flipToBack();
      });

      const backHead = document.createElement('div');
      backHead.className = 'rule-card-head';

      const backKicker = document.createElement('span');
      backKicker.className = 'rule-back-kicker';
      backKicker.textContent = `Cairn · #${item.num}`;

      const backHeadRight = document.createElement('div');
      backHeadRight.className = 'rule-head-actions';

      const flipBackBtn = document.createElement('button');
      flipBackBtn.type = 'button';
      flipBackBtn.className = 'rule-flip-back-btn';
      flipBackBtn.textContent = 'Flip back ↺';
      flipBackBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sfx.click();
        flippedRuleKeys.delete(key);
        li.classList.remove('is-flipped');
        front.inert = false;
        front.setAttribute('aria-hidden', 'false');
        back.inert = true;
        back.setAttribute('aria-hidden', 'true');
        cue.setAttribute('aria-expanded', 'false');
        if (els.guideFlipAllBtn) {
          els.guideFlipAllBtn.setAttribute('aria-pressed', 'false');
          els.guideFlipAllLabel.textContent = 'Reveal all';
        }
      });

      const backPinBtn = document.createElement('button');
      backPinBtn.type = 'button';
      backPinBtn.className = 'rule-pin-btn';
      backPinBtn.setAttribute('aria-pressed', String(saved));
      backPinBtn.setAttribute('aria-label', saved ? `Remove rule ${item.num} from pocket` : `Save rule ${item.num} to pocket`);
      backPinBtn.title = saved ? 'Saved in pocket' : 'Save to pocket';
      backPinBtn.appendChild(
        createSvgIcon('M4 2.5h8a1 1 0 0 1 1 1v10l-5-3-5 3v-10a1 1 0 0 1 1-1z', 'icon-xs', '1.6')
      );
      backPinBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleRuleSaved(key);
      });

      backHeadRight.append(flipBackBtn, backPinBtn);
      backHead.append(backKicker, backHeadRight);

      const backTitle = document.createElement('h3');
      backTitle.className = 'rule-back-title';
      backTitle.textContent = item.title;

      const rule = document.createElement('p');
      rule.className = 'rule-takeaway';
      const strong = document.createElement('strong');
      strong.textContent = 'Rule: ';
      rule.append(strong, document.createTextNode(item.rule));

      const backActions = document.createElement('div');
      backActions.className = 'rule-back-actions';

      const usedBtn = document.createElement('button');
      usedBtn.type = 'button';
      usedBtn.className = 'rule-micro-btn is-used';
      usedBtn.setAttribute('aria-pressed', String(used));
      usedBtn.append(
        createSvgIcon('M3.5 8.5l3 3 6-6.5', 'icon-xs', '1.9'),
        document.createTextNode(used ? 'Used' : 'Used this')
      );
      usedBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleRuleUsed(key);
      });

      const applyBtn = document.createElement('button');
      applyBtn.type = 'button';
      applyBtn.className = 'rule-micro-btn is-apply';
      applyBtn.append(
        document.createTextNode('Apply'),
        createSvgIcon('M6 3.5L10.5 8 6 12.5', 'icon-xs', '1.8')
      );
      applyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openApplyModal('work', applyBtn, item);
      });

      const shareBtn = document.createElement('button');
      shareBtn.type = 'button';
      shareBtn.className = 'rule-micro-btn is-share';
      const shareLabel = document.createElement('span');
      shareLabel.textContent = 'Share';
      shareBtn.append(
        createSvgIcon('M8 2.5v7.5M5 5.5L8 2.5l3 3M3.5 10.5v2a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-2', 'icon-xs', '1.6'),
        shareLabel
      );
      shareBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        shareRuleCard(item, bundle, shareBtn, shareLabel);
      });

      backActions.append(usedBtn, applyBtn, shareBtn);
      back.append(backHead, backTitle, rule, backActions);

      inner.append(front, back);
      li.appendChild(inner);
      els.guideGrid.appendChild(li);
    });

    // Show all / Show fewer button when in default All view with >6 rules
    const canToggleMore = activeGuideFilter === 'all' && !q && filtered.length > 6;
    els.guideMoreWrap.hidden = !canToggleMore;
    if (canToggleMore) {
      const remaining = filtered.length - 6;
      els.guideMoreBtn.classList.toggle('is-expanded', guideExpanded);
      els.guideMoreLabel.textContent = guideExpanded
        ? 'Show fewer rules'
        : `Show all ${filtered.length} rules (${remaining} more)`;
    }
  }

  function renderAll() {
    syncSoundButtons();
    renderHeaderAndHero();
    renderLearningPath();
    renderApplySection();
    renderFieldGuide();
  }

  // =========================================================================
  // Interactive Session Stage (Supports BOTH First Principles & Second-Order)
  // =========================================================================

  let activeSession = null;
  let remainingBlocks = [];
  let keptFacts = [];
  let peelAnimating = false;
  let peelSideToggle = true;
  let lastTriggerEl = null;
  let sessionTransitionTimer = null;

  function clearSessionTransitionTimer() {
    if (sessionTransitionTimer) {
      window.clearTimeout(sessionTransitionTimer);
      sessionTransitionTimer = null;
    }
  }

  // Second-Order stage state
  let soRowIndex = 0;
  let soMappedRows = [];
  let soBottomLensActive = false;
  let soCheckedGates = new Set();
  let soSeenHorizons = new Set();
  let soCurrentHorizonIdx = 0;

  // Systems Thinking stage state
  let sysLayerIndex = 0;
  let sysMappedLayers = [];
  let sysLeverageLensActive = false;
  let sysBottleneckFound = false;
  let sysTestedBars = new Set();
  let sysExploredStairs = new Set();
  let sysSelectedStairIdx = -1;

  function findSessionById(sessionId) {
    return (
      FP_SESSIONS.find((s) => s.id === sessionId) ||
      FP2_SESSIONS.find((s) => s.id === sessionId) ||
      SO_SESSIONS.find((s) => s.id === sessionId) ||
      SO2_SESSIONS.find((s) => s.id === sessionId) ||
      SYS_SESSIONS.find((s) => s.id === sessionId) ||
      SYS2_SESSIONS.find((s) => s.id === sessionId) ||
      GT_SESSIONS.find((s) => s.id === sessionId) ||
      GT2_SESSIONS.find((s) => s.id === sessionId) ||
      getActiveSessions()[0]
    );
  }

  function openSession(sessionId, triggerEl) {
    clearSessionTransitionTimer();
    const session = findSessionById(sessionId);
    activeSession = session;
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();

    els.viewMove.hidden = true;
    els.viewShare.hidden = true;
    els.moveFeedback.hidden = true;

    if (isGameTheoryModule(session.module)) {
      els.viewPeel.hidden = true;
      els.viewChain.hidden = true;
      els.viewSystem.hidden = true;
      els.viewGame.hidden = false;
      initGameTheoryStage(session);
    } else if (isSystemsModule(session.module)) {
      els.viewPeel.hidden = true;
      els.viewChain.hidden = true;
      els.viewGame.hidden = true;
      els.viewSystem.hidden = false;
      initSystemsStage(session);
    } else if (isSecondOrderModule(session.module)) {
      els.viewPeel.hidden = true;
      els.viewSystem.hidden = true;
      els.viewGame.hidden = true;
      els.viewChain.hidden = false;
      initSecondOrderStage(session);
    } else {
      els.viewChain.hidden = true;
      els.viewSystem.hidden = true;
      els.viewGame.hidden = true;
      els.viewPeel.hidden = false;
      initFirstPrinciplesStage(session);
    }

    updateStageProgress();
    els.sessionModal.hidden = false;
    document.body.classList.add('modal-open');
    els.sessionCloseBtn.focus();
  }

  // First Principles optional mini-tools state (Part 1 & Part 2 micro-toys)
  let fpWhyStep = 1;
  let fpThereforeActive = false;
  let fpCheckedGates = new Set();
  let fp2SolvedClaims = new Set();
  let fp2SeenRungs = new Set();
  let fp2ActiveRung = -1;
  let fp2SeenBranches = new Set();
  let fp2ActiveBranch = -1;

  function initFirstPrinciplesStage(session) {
    remainingBlocks = session.blocks.map((b) => ({ ...b }));
    keptFacts = [];
    peelAnimating = false;
    fpWhyStep = 1;
    fpThereforeActive = false;
    fpCheckedGates = new Set();
    fp2SolvedClaims = new Set();
    fp2SeenRungs = new Set();
    fp2ActiveRung = -1;
    fp2SeenBranches = new Set();
    fp2ActiveBranch = -1;

    els.stageContextChip.textContent = `${session.domain} · ${session.scenario}`;
    els.stageContextChip.classList.toggle('is-personal', session.domain === 'Personal');
    els.stageTitle.textContent = session.title;
    els.stageStory.textContent = session.story;
    els.ahaToast.hidden = true;
    els.bedrockTray.classList.remove('is-glowing');
    els.btnPeelHabit.disabled = false;
    els.btnKeepFact.disabled = false;

    els.fpWhysBox.hidden = session.tool !== 'whys';
    els.fpGateBox.hidden = session.tool !== 'gates';
    els.fp2FrhgBox.hidden = session.tool !== 'frhg';
    els.fp2GoalBox.hidden = session.tool !== 'goal';
    els.fp2LimitBox.hidden = session.tool !== 'limit';
    els.fp2ChainBox.hidden = session.tool !== 'chain';

    if (session.tool === 'whys' && session.whys) {
      if (els.fpWhysTraps) els.fpWhysTraps.hidden = !session.showTraps;
      renderFpWhys(session.whys);
    }
    if (session.tool === 'gates' && session.gates) {
      resetToolNote(els.fpGateNote);
      renderFpSessionGates(session.gates);
    }
    if (session.tool === 'frhg' && session.frhgClaims) {
      resetToolNote(els.fp2FrhgNote);
      renderFp2FrhgToy(session.frhgClaims);
    }
    if (session.tool === 'goal' && session.goalRungs) {
      resetToolNote(els.fp2GoalNote);
      renderFp2GoalStaircase(session.goalRungs);
    }
    if (session.tool === 'limit' && session.limitBranches) {
      resetToolNote(els.fp2LimitNote);
      renderFp2LimitTree(session.limitBranches);
    }
    if (session.tool === 'chain') {
      if (els.fp2ChainSlider) els.fp2ChainSlider.value = '10';
      updateFp2ChainSlider(10);
    }

    renderClayStack();
    renderBedrockTray();
  }

  function renderFp2FrhgToy(claims) {
    els.fp2FrhgList.innerHTML = '';
    claims.forEach((c) => {
      const solved = fp2SolvedClaims.has(c.id);
      const li = document.createElement('li');
      li.className = `frhg-item${solved ? ' is-solved' : ''}`;

      const text = document.createElement('span');
      text.className = 'frhg-claim';
      text.textContent = c.text;

      const group = document.createElement('div');
      group.className = 'frhg-toggle';

      ['F', 'R', 'H', 'G'].forEach((tag) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `frhg-pill${solved && c.answer === tag ? ' is-right' : ''}`;
        btn.dataset.tag = tag;
        btn.textContent = tag;
        btn.disabled = solved;
        btn.addEventListener('click', () => {
          if (tag === c.answer) {
            fp2SolvedClaims.add(c.id);
            sfx.lock();
            els.fp2FrhgNote.textContent = c.note;
            renderFp2FrhgToy(claims);
          } else {
            sfx.wobble();
            btn.classList.add('is-wrong');
            els.fp2FrhgNote.textContent =
              tag === 'F'
                ? 'Be strict with F! Only mark F if you verified the source or nature fixes it.'
                : `Not quite ${tag}—check whether the person verified the source, read the actual rule, or just heard it.`;
            window.setTimeout(() => btn.classList.remove('is-wrong'), 500);
          }
        });
        group.appendChild(btn);
      });

      li.append(text, group);
      els.fp2FrhgList.appendChild(li);
    });

    const allDone = fp2SolvedClaims.size >= claims.length;
    els.fp2FrhgCount.textContent = allDone ? '4 / 4 tagged ✓' : `${fp2SolvedClaims.size} / ${claims.length} tagged`;
    els.fp2FrhgCount.classList.toggle('is-explored', allDone);
  }

  function renderFp2GoalStaircase(rungs) {
    els.fp2GoalStairs.innerHTML = '';
    rungs.forEach((r, idx) => {
      const seen = fp2SeenRungs.has(r.id);
      const active = fp2ActiveRung === idx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `goal-rung${r.sweetSpot ? ' is-sweet-spot' : ''}${seen ? ' is-seen' : ''}${active ? ' is-active' : ''}`;
      btn.dataset.rung = String(idx);
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(active));

      const tag = document.createElement('span');
      tag.className = 'goal-rung-tag';
      tag.textContent = seen ? r.tag : `Round ${idx + 1}`;

      const txt = document.createElement('span');
      txt.className = 'goal-rung-text';
      txt.textContent = r.text;

      btn.append(tag, txt);
      btn.addEventListener('click', () => {
        fp2SeenRungs.add(r.id);
        fp2ActiveRung = idx;
        if (r.sweetSpot) sfx.lock();
        else sfx.click();
        els.fp2GoalNote.textContent = r.note;
        renderFp2GoalStaircase(rungs);
      });
      els.fp2GoalStairs.appendChild(btn);
    });

    const allSeen = fp2SeenRungs.size >= rungs.length;
    els.fp2GoalCount.textContent = allSeen ? 'Real goal spotted ✓' : `${fp2SeenRungs.size} / ${rungs.length} explored`;
    els.fp2GoalCount.classList.toggle('is-explored', allSeen);
  }

  function renderFp2LimitTree(branches) {
    els.fp2LimitTree.innerHTML = '';
    branches.forEach((b, idx) => {
      const active = fp2ActiveBranch === idx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `limit-branch${active ? ' is-active' : ''}`;
      btn.setAttribute('aria-pressed', String(active));

      const cond = document.createElement('span');
      cond.className = 'limit-branch-cond';
      cond.textContent = b.cond;

      const act = document.createElement('span');
      act.className = 'limit-branch-act';
      act.textContent = b.action;

      btn.append(cond, act);
      btn.addEventListener('click', () => {
        fp2SeenBranches.add(b.id);
        fp2ActiveBranch = idx;
        sfx.lock();
        els.fp2LimitNote.textContent = b.note;
        renderFp2LimitTree(branches);
      });
      els.fp2LimitTree.appendChild(btn);
    });

    const allSeen = fp2SeenBranches.size >= branches.length;
    els.fp2LimitCount.textContent = allSeen ? '3 / 3 explored ✓' : `${fp2SeenBranches.size} / ${branches.length} explored`;
    els.fp2LimitCount.classList.toggle('is-explored', allSeen);
  }

  function updateFp2ChainSlider(steps) {
    const n = Math.max(1, Math.min(10, Number(steps) || 10));
    const pct = Math.round(Math.pow(0.9, n) * 100);
    const isSafe = n <= 3;
    els.fp2ChainStepsPill.textContent = `${n} ${n === 1 ? 'step' : 'steps'}`;
    els.fp2ChainStepsPill.classList.toggle('is-explored', isSafe);
    els.fp2ChainPct.textContent = `${pct}%`;
    els.fp2ChainPct.classList.toggle('is-safe', isSafe);
    els.fp2ChainFill.style.width = `${pct}%`;
    els.fp2ChainFill.classList.toggle('is-safe', isSafe);
    els.fp2ChainSub.textContent = `chance the whole ${n}-step plan works (0.9^${n})`;
    els.fp2ChainNote.textContent = isSafe
      ? `Short chain (${pct}% odds)! Fewer steps protect you far better than worrying harder about ten.`
      : `At ${n} steps, even 90% confidence per step drops total odds to ${pct}%. Slide left to see the power of cutting steps.`;
  }

  function renderFpWhys(whys) {
    els.fpWhysTrail.innerHTML = '';
    const visible = whys.slice(0, fpWhyStep);
    const done = fpWhyStep >= whys.length;
    const hasTherefore = Boolean(activeSession && activeSession.thereforeChain);

    if (fpThereforeActive && hasTherefore) {
      activeSession.thereforeChain.forEach((line, idx) => {
        const li = document.createElement('li');
        li.className = `why-step ${idx === activeSession.thereforeChain.length - 1 ? 'is-root' : ''}`;
        const badge = document.createElement('span');
        badge.className = 'why-badge';
        badge.textContent = idx === 0 ? 'Root' : 'Therefore';
        const text = document.createElement('span');
        text.textContent = line;
        li.append(badge, text);
        els.fpWhysTrail.appendChild(li);
      });
    } else {
      visible.forEach((step, idx) => {
        const li = document.createElement('li');
        const isRoot = done && idx === whys.length - 1;
        li.className = `why-step ${isRoot ? 'is-root' : ''}`;

        const badge = document.createElement('span');
        badge.className = 'why-badge';
        badge.textContent = step.tag;

        const text = document.createElement('span');
        text.textContent = step.text;

        li.append(badge, text);
        els.fpWhysTrail.appendChild(li);
      });
    }

    els.fpWhysCount.textContent = fpThereforeActive
      ? 'Chain verified backwards ✓'
      : done
      ? 'Root cause found ✓'
      : `Step ${fpWhyStep} of ${whys.length}`;
    els.fpWhysCount.classList.toggle('is-explored', done || fpThereforeActive);
    els.btnFpAskWhy.hidden = done;
    els.btnFpAskWhyLabel.textContent = fpWhyStep === whys.length - 1 ? 'Ask why one more time' : 'Ask why?';
    if (els.btnFpTherefore) {
      els.btnFpTherefore.hidden = !(done && hasTherefore);
      els.btnFpThereforeLabel.textContent = fpThereforeActive
        ? 'Show forward "Why?" chain'
        : 'Check backwards ("Therefore")';
    }
  }

  function renderFpSessionGates(gates) {
    els.fpGatePills.innerHTML = '';
    gates.forEach((g) => {
      const checked = fpCheckedGates.has(g.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gate-pill';
      btn.setAttribute('aria-pressed', String(checked));
      btn.textContent = g.label;
      btn.addEventListener('click', () => {
        if (fpCheckedGates.has(g.id)) {
          fpCheckedGates.delete(g.id);
          sfx.click();
        } else {
          fpCheckedGates.add(g.id);
          sfx.lock();
        }
        els.fpGateNote.textContent = g.reason;
        renderFpSessionGates(gates);
      });
      els.fpGatePills.appendChild(btn);
    });

    const allChecked = fpCheckedGates.size >= gates.length;
    els.fpGateCount.textContent = allChecked
      ? '3 / 3 checked ✓'
      : `${fpCheckedGates.size} / ${gates.length} checked`;
    els.fpGateCount.classList.toggle('is-explored', allChecked);
    if (allChecked) {
      els.fpGateNote.textContent = 'All 3 gates apply—this plan truly deserves First Principles before you quit!';
    }
  }

  // Second-Order Part 2 interactive micro-toy state
  let so2SeenLenses = new Set();
  let so2ActiveLens = -1;
  let so2SeenGoodhart = new Set();
  let so2ActiveGoodhart = -1;
  let so2SolvedDoors = new Set();
  let so2SeenStakeholders = new Set();
  let so2ActiveStakeholder = -1;

  function initSecondOrderStage(session) {
    soRowIndex = 0;
    soMappedRows = [];
    soBottomLensActive = false;
    soCheckedGates = new Set();
    soSeenHorizons = new Set(['10m']);
    soCurrentHorizonIdx = 0;
    so2SeenLenses = new Set();
    so2ActiveLens = -1;
    so2SeenGoodhart = new Set();
    so2ActiveGoodhart = -1;
    so2SolvedDoors = new Set();
    so2SeenStakeholders = new Set();
    so2ActiveStakeholder = -1;

    els.soStageContextChip.textContent = `${session.domain} · ${session.scenario}`;
    els.soStageContextChip.classList.toggle('is-personal', session.domain === 'Personal');
    els.soStageTitle.textContent = session.title;
    els.soStageStory.textContent = session.story;
    els.soDecisionText.textContent = session.decision;
    els.soAhaToast.hidden = true;
    els.soBottomBar.hidden = true;
    els.chainBoard.classList.remove('is-bottom-lens');

    // Optional interactive tools (Part 1 & Part 2 micro-toys)
    els.soDialBox.hidden = session.tool !== 'dial';
    els.soGateBox.hidden = session.tool !== 'gates';
    if (els.so2IncentiveBox) els.so2IncentiveBox.hidden = session.tool !== 'incentive';
    if (els.so2GoodhartBox) els.so2GoodhartBox.hidden = session.tool !== 'goodhart';
    if (els.so2DoorBox) els.so2DoorBox.hidden = session.tool !== 'door';
    if (els.so2StakeholderBox) els.so2StakeholderBox.hidden = session.tool !== 'stakeholder';
    if (els.so2CompoundBox) els.so2CompoundBox.hidden = session.tool !== 'compound';

    if (session.tool === 'dial' && session.horizons) {
      renderHorizonDial(session.horizons);
    }
    if (session.tool === 'gates' && session.gates) {
      resetToolNote(els.soGateNote);
      renderSessionGates(session.gates);
    }
    if (session.tool === 'incentive' && session.incentiveLenses) {
      resetToolNote(els.so2IncentiveNote);
      renderSo2IncentiveAudit(session.incentiveLenses);
    }
    if (session.tool === 'goodhart' && session.goodhartDesigns) {
      resetToolNote(els.so2GoodhartNote);
      renderSo2GoodhartCards(session.goodhartDesigns);
    }
    if (session.tool === 'door' && session.doorItems) {
      resetToolNote(els.so2DoorNote);
      renderSo2DoorClassifier(session.doorItems);
    }
    if (session.tool === 'stakeholder' && session.stakeholders) {
      resetToolNote(els.so2StakeholderNote);
      renderSo2StakeholderMap(session.stakeholders);
    }
    if (session.tool === 'compound') {
      if (els.so2CompoundSlider) els.so2CompoundSlider.value = '-2';
      updateSo2CompoundSlider(-2);
    }

    renderSecondOrderChain();
  }

  function renderSo2IncentiveAudit(lenses) {
    els.so2IncentiveGrid.innerHTML = '';
    lenses.forEach((lens, idx) => {
      const seen = so2SeenLenses.has(lens.id);
      const active = so2ActiveLens === idx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mastery-lens-btn${active ? ' is-active' : ''}${seen ? ' is-seen' : ''}`;
      btn.setAttribute('aria-pressed', String(active));

      const tag = document.createElement('span');
      tag.className = 'mastery-lens-tag';
      tag.textContent = lens.tag;
      const title = document.createElement('span');
      title.className = 'mastery-lens-title';
      title.textContent = lens.title;
      btn.append(tag, title);

      btn.addEventListener('click', () => {
        so2SeenLenses.add(lens.id);
        so2ActiveLens = idx;
        sfx.lock();
        els.so2IncentiveNote.textContent = lens.note;
        renderSo2IncentiveAudit(lenses);
      });
      els.so2IncentiveGrid.appendChild(btn);
    });
    const allDone = so2SeenLenses.size >= lenses.length;
    els.so2IncentiveCount.textContent = allDone
      ? '4 / 4 checked ✓'
      : `${so2SeenLenses.size} / ${lenses.length} checked`;
    els.so2IncentiveCount.classList.toggle('is-explored', allDone);
  }

  function renderSo2GoodhartCards(designs) {
    els.so2GoodhartCards.innerHTML = '';
    designs.forEach((d, idx) => {
      const active = so2ActiveGoodhart === idx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `limit-branch${active ? ' is-active' : ''}`;
      btn.setAttribute('aria-pressed', String(active));

      const cond = document.createElement('span');
      cond.className = 'limit-branch-cond';
      cond.textContent = d.cond;
      const act = document.createElement('span');
      act.className = 'limit-branch-act';
      act.textContent = d.action;
      btn.append(cond, act);

      btn.addEventListener('click', () => {
        so2SeenGoodhart.add(d.id);
        so2ActiveGoodhart = idx;
        if (d.id === 'raw') sfx.wobble();
        else sfx.lock();
        els.so2GoodhartNote.textContent = d.note;
        renderSo2GoodhartCards(designs);
      });
      els.so2GoodhartCards.appendChild(btn);
    });
    const allDone = so2SeenGoodhart.size >= designs.length;
    els.so2GoodhartCount.textContent = allDone
      ? '3 / 3 tested ✓'
      : `${so2SeenGoodhart.size} / ${designs.length} tested`;
    els.so2GoodhartCount.classList.toggle('is-explored', allDone);
  }

  function renderSo2DoorClassifier(items) {
    els.so2DoorList.innerHTML = '';
    items.forEach((item) => {
      const solved = so2SolvedDoors.has(item.id);
      const li = document.createElement('li');
      li.className = `frhg-item${solved ? ' is-solved' : ''}`;

      const text = document.createElement('span');
      text.className = 'frhg-claim';
      text.textContent = item.text;

      const group = document.createElement('div');
      group.className = 'frhg-toggle';

      ['T1', 'T2'].forEach((tag) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `frhg-pill is-door-pill${solved && item.answer === tag ? ' is-right' : ''}`;
        btn.textContent = tag;
        btn.disabled = solved;
        btn.addEventListener('click', () => {
          if (tag === item.answer) {
            so2SolvedDoors.add(item.id);
            sfx.lock();
            els.so2DoorNote.textContent = item.note;
            renderSo2DoorClassifier(items);
          } else {
            sfx.wobble();
            btn.classList.add('is-wrong');
            els.so2DoorNote.textContent =
              tag === 'T1'
                ? 'Actually easily reversible (T2)—walk through fast and test instead of stalling!'
                : 'Careful! That choice is hard and expensive to unwind (Type 1 One-Way Door).';
            window.setTimeout(() => btn.classList.remove('is-wrong'), 500);
          }
        });
        group.appendChild(btn);
      });

      li.append(text, group);
      els.so2DoorList.appendChild(li);
    });
    const allDone = so2SolvedDoors.size >= items.length;
    els.so2DoorCount.textContent = allDone
      ? '4 / 4 sorted ✓'
      : `${so2SolvedDoors.size} / ${items.length} sorted`;
    els.so2DoorCount.classList.toggle('is-explored', allDone);
  }

  function renderSo2StakeholderMap(stakeholders) {
    els.so2StakeholderGrid.innerHTML = '';
    stakeholders.forEach((actor, idx) => {
      const seen = so2SeenStakeholders.has(actor.id);
      const active = so2ActiveStakeholder === idx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mastery-lens-btn${active ? ' is-active' : ''}${seen ? ' is-seen' : ''}`;
      btn.setAttribute('aria-pressed', String(active));

      const tag = document.createElement('span');
      tag.className = 'mastery-lens-tag';
      tag.textContent = actor.tag;
      const title = document.createElement('span');
      title.className = 'mastery-lens-title';
      title.textContent = actor.title;
      btn.append(tag, title);

      btn.addEventListener('click', () => {
        so2SeenStakeholders.add(actor.id);
        so2ActiveStakeholder = idx;
        sfx.lock();
        els.so2StakeholderNote.textContent = actor.note;
        renderSo2StakeholderMap(stakeholders);
      });
      els.so2StakeholderGrid.appendChild(btn);
    });
    const allDone = so2SeenStakeholders.size >= stakeholders.length;
    els.so2StakeholderCount.textContent = allDone
      ? '4 / 4 traced ✓'
      : `${so2SeenStakeholders.size} / ${stakeholders.length} traced`;
    els.so2StakeholderCount.classList.toggle('is-explored', allDone);
  }

  function updateSo2CompoundSlider(weeklyPct) {
    const r = Math.max(-3, Math.min(3, Number(weeklyPct) || 0));
    const mult = Math.pow(1 + r / 100, 52);
    const isPositive = r >= 0;
    const barPct = Math.min(100, Math.max(6, Math.round((mult / 4.65) * 100)));
    els.so2CompoundPill.textContent = `${r > 0 ? '+' : ''}${r}% / wk`;
    els.so2CompoundPill.classList.toggle('is-explored', r > 0);
    els.so2CompoundVal.textContent = `${mult.toFixed(2)}×`;
    els.so2CompoundVal.classList.toggle('is-safe', isPositive);
    els.so2CompoundFill.style.width = `${barPct}%`;
    els.so2CompoundFill.classList.toggle('is-safe', isPositive);
    if (r < 0) {
      els.so2CompoundSub.textContent = `sharp capacity left after 52 weeks of ${r}% weekly leaks`;
      els.so2CompoundNote.textContent = `At ${r}%/week, 52 tiny leaks leave just ${Math.round(mult * 100)}% of your energy—run a pre-mortem before saying yes.`;
    } else if (r === 0) {
      els.so2CompoundSub.textContent = 'flat baseline over 52 weeks (no net leak or edge)';
      els.so2CompoundNote.textContent = 'Slide right to see positive compounding—or left to see how small recurring yeses silently drain a year.';
    } else {
      els.so2CompoundSub.textContent = `compounded output after 52 weeks of +${r}% protected weekly focus`;
      els.so2CompoundNote.textContent = `Protecting just +${r}% weekly focus compounds to ${mult.toFixed(2)}× over a year—protect your core habits like gold.`;
    }
  }

  function renderHorizonDial(horizons) {
    els.soHorizonDial.innerHTML = '';
    horizons.forEach((h, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dial-stop ${idx === soCurrentHorizonIdx ? 'is-active' : ''} ${soSeenHorizons.has(h.id) ? 'is-seen' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === soCurrentHorizonIdx));
      btn.textContent = h.label;
      btn.addEventListener('click', () => {
        sfx.click();
        soCurrentHorizonIdx = idx;
        soSeenHorizons.add(h.id);
        renderHorizonDial(horizons);
      });
      els.soHorizonDial.appendChild(btn);
    });

    const cur = horizons[soCurrentHorizonIdx];
    const allSeen = soSeenHorizons.size >= horizons.length;
    els.soDialCount.textContent = allSeen
      ? '3 / 3 explored ✓'
      : `${soSeenHorizons.size} / ${horizons.length} horizons`;
    els.soDialCount.classList.toggle('is-explored', allSeen);
    els.soHorizonValence.textContent = cur.valenceText;
    els.soHorizonValence.className = `valence-pill ${cur.valence === '+' ? 'is-plus' : 'is-minus'}`;
    els.soHorizonText.textContent = cur.text;
  }

  function renderSessionGates(gates) {
    els.soGatePills.innerHTML = '';
    gates.forEach((g) => {
      const checked = soCheckedGates.has(g.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gate-pill';
      btn.setAttribute('aria-pressed', String(checked));
      btn.textContent = g.label;
      btn.addEventListener('click', () => {
        if (soCheckedGates.has(g.id)) {
          soCheckedGates.delete(g.id);
          sfx.click();
        } else {
          soCheckedGates.add(g.id);
          sfx.lock();
        }
        els.soGateNote.textContent = g.reason;
        renderSessionGates(gates);
      });
      els.soGatePills.appendChild(btn);
    });

    const allChecked = soCheckedGates.size >= gates.length;
    els.soGateCount.textContent = allChecked
      ? '3 / 3 checked ✓'
      : `${soCheckedGates.size} / ${gates.length} checked`;
    els.soGateCount.classList.toggle('is-explored', allChecked);
    if (allChecked) {
      els.soGateNote.textContent = 'All 3 gates apply—this decision truly deserves a 3-row ripple map!';
    }
  }

  function syncDominoRippleBar() {
    if (!els.dominoRippleBar) return;
    const units = Array.from(els.dominoRippleBar.querySelectorAll('.domino-unit'));
    units.forEach((unit, idx) => {
      const tipped = idx < soRowIndex;
      const ready = !soBottomLensActive && idx === soRowIndex;
      unit.classList.toggle('is-tipped', tipped);
      unit.classList.toggle('is-ready', ready);
    });
    els.dominoRippleBar.classList.toggle('is-bottom-lens', soBottomLensActive);
    const fillWidths = ['0%', '36%', '70%', '100%'];
    els.dominoTrackFill.style.width = fillWidths[Math.min(soRowIndex, 3)];
  }

  function renderSecondOrderChain() {
    if (!activeSession || !isSecondOrderModule(activeSession.module)) return;
    const rows = activeSession.rows;

    syncDominoRippleBar();

    els.soChainRows.innerHTML = '';
    rows.forEach((rowDef, idx) => {
      const mapped = soMappedRows[idx];
      const slot = document.createElement('div');
      slot.className = 'chain-row-slot';
      slot.dataset.rowIndex = String(idx);

      if (mapped) {
        slot.classList.add(mapped.valence === '+' ? 'is-filled-plus' : 'is-filled-minus');
      } else if (idx === soRowIndex) {
        slot.classList.add('is-current-row');
      }

      const meta = document.createElement('div');
      meta.className = 'chain-row-meta';
      const label = document.createElement('span');
      label.className = 'chain-row-label';
      label.textContent = rowDef.label;
      meta.appendChild(label);

      if (mapped) {
        const val = document.createElement('span');
        val.className = `valence-pill ${mapped.valence === '+' ? 'is-plus' : 'is-minus'}`;
        val.textContent = mapped.valence === '+' ? '+ Feels good' : '- Hidden cost';
        meta.appendChild(val);
      }

      slot.appendChild(meta);

      if (mapped) {
        const text = document.createElement('div');
        text.className = 'chain-row-value';
        text.textContent = mapped.text;
        slot.appendChild(text);
      } else {
        const ph = document.createElement('div');
        ph.className = 'chain-row-placeholder';
        ph.textContent = idx === soRowIndex ? rowDef.prompt : 'Waiting for the previous ripple...';
        slot.appendChild(ph);
      }

      els.soChainRows.appendChild(slot);
    });

    // Choices or "Read the bottom row first" lens
    els.soChainChoices.innerHTML = '';

    if (soRowIndex < rows.length) {
      const activeRow = rows[soRowIndex];
      els.chainPrompt.textContent = activeRow.prompt;
      els.chainStepPill.textContent = `Row ${soRowIndex + 1} of ${rows.length}`;
      els.soBottomBar.hidden = true;

      activeRow.choices.forEach((choice) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chain-choice-btn';
        btn.textContent = choice.text;

        btn.addEventListener('click', () => {
          if (!choice.correct) {
            sfx.wobble();
            btn.classList.remove('is-wrong');
            void btn.offsetWidth;
            btn.classList.add('is-wrong');
            showSoAhaToast(choice.nudge, 'nudge');
            return;
          }

          sfx.ripple(soRowIndex);
          soMappedRows.push(choice);
          soRowIndex += 1;
          showSoAhaToast(choice.aha, choice.valence === '+' ? 'peel' : 'fact');
          renderSecondOrderChain();
          updateStageProgress();
        });

        els.soChainChoices.appendChild(btn);
      });
    } else {
      els.chainPrompt.textContent = soBottomLensActive
        ? 'Row 3 spotlighted — judge the decision by the bottom row first'
        : 'All 3 rows mapped — spotlight the bottom row';
      els.chainStepPill.textContent = '3 of 3 mapped';
      els.soBottomBar.hidden = false;
      els.btnReadBottomLabel.textContent = soBottomLensActive
        ? 'Choose your Second-Order move'
        : 'Read the bottom row first';
    }
  }

  function showSoAhaToast(message, variant) {
    els.soAhaToast.className = `aha-toast is-${variant}`;
    els.soAhaText.textContent = message;
    els.soAhaToast.hidden = false;
  }

  function handleBottomRowLensClick() {
    if (!activeSession || !isSecondOrderModule(activeSession.module)) return;

    if (!soBottomLensActive) {
      soBottomLensActive = true;
      sfx.lock();
      els.chainBoard.classList.add('is-bottom-lens');
      syncDominoRippleBar();
      showSoAhaToast(activeSession.bottomInsight, 'fact');
      els.btnReadBottomLabel.textContent = 'Choose your Second-Order move';
      els.chainPrompt.textContent = 'Row 3 spotlighted — compare it against Row 1';
      return;
    }

    openMoveStep();
  }

  // =========================================================================
  // Systems Thinking Iceberg Stage + Bottleneck Visualizer + Leverage Stairs
  // =========================================================================

  // Systems Thinking Part 2 interactive micro-toy state
  let sys2KeystoneFound = false;
  let sys2ActiveKeystone = -1;
  let sys2DelayModeIdx = 0;
  let sys2SeenArchetypes = new Set();
  let sys2ActiveArchetype = -1;
  let sys2CommonsSyncs = 0;
  let sys2CommonsRuleOn = false;
  let sys2CommonsBlockedCount = 0;
  let sys2SeenMeadows = new Set();
  let sys2ActiveMeadows = -1;

  function initSystemsStage(session) {
    sysLayerIndex = 0;
    sysMappedLayers = [];
    sysLeverageLensActive = false;
    sysBottleneckFound = false;
    sysTestedBars = new Set();
    sysExploredStairs = new Set();
    sysSelectedStairIdx = -1;
    sys2KeystoneFound = false;
    sys2ActiveKeystone = -1;
    sys2DelayModeIdx = 0;
    sys2SeenArchetypes = new Set();
    sys2ActiveArchetype = -1;
    sys2CommonsSyncs = 0;
    sys2CommonsRuleOn = false;
    sys2CommonsBlockedCount = 0;
    sys2SeenMeadows = new Set();
    sys2ActiveMeadows = -1;

    els.sysStageContextChip.textContent = `${session.domain} · ${session.scenario}`;
    els.sysStageContextChip.classList.toggle('is-personal', session.domain === 'Personal');
    els.sysStageTitle.textContent = session.title;
    els.sysStageStory.textContent = session.story;
    els.sysSystemText.textContent = session.systemLabel;
    els.sysAhaToast.hidden = true;
    els.sysBottomBar.hidden = true;
    els.sysBoard.classList.remove('is-bottom-lens');

    els.sysBottleneckBox.hidden = session.tool !== 'bottleneck';
    els.sysStaircaseBox.hidden = session.tool !== 'staircase';
    if (els.sys2KeystoneBox) els.sys2KeystoneBox.hidden = session.tool !== 'keystone';
    if (els.sys2DelayBox) els.sys2DelayBox.hidden = session.tool !== 'delay-sim';
    if (els.sys2ArchetypeBox) els.sys2ArchetypeBox.hidden = session.tool !== 'archetype';
    if (els.sys2CommonsBox) els.sys2CommonsBox.hidden = session.tool !== 'commons';
    if (els.sys2MeadowsBox) els.sys2MeadowsBox.hidden = session.tool !== 'meadows';

    if (session.tool === 'bottleneck' && session.bars) {
      resetToolNote(els.sysBottleneckNote);
      renderBottleneckBars(session.bars);
    }
    if (session.tool === 'staircase' && session.stairs) {
      resetToolNote(els.sysStaircaseNote);
      renderSessionStaircase(session.stairs);
    }
    if (session.tool === 'keystone' && session.keystoneNodes) {
      resetToolNote(els.sys2KeystoneNote);
      renderSys2KeystoneFinder(session.keystoneNodes);
    }
    if (session.tool === 'delay-sim' && session.delayModes) {
      renderSys2DelaySim(session.delayModes);
    }
    if (session.tool === 'archetype' && session.archetypeLoops) {
      resetToolNote(els.sys2ArchetypeNote);
      renderSys2ArchetypeInspector(session.archetypeLoops);
    }
    if (session.tool === 'commons') {
      renderSys2CommonsMeter();
    }
    if (session.tool === 'meadows' && session.meadowsRungs) {
      resetToolNote(els.sys2MeadowsNote);
      renderSys2MeadowsLadder(session.meadowsRungs);
    }

    renderSystemsIcebergStage();
  }

  function renderSys2KeystoneFinder(nodes) {
    els.sys2KeystoneGrid.innerHTML = '';
    nodes.forEach((node, idx) => {
      const active = sys2ActiveKeystone === idx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mastery-lens-btn${node.isKeystone ? ' is-keystone' : ''}${active ? ' is-active' : ''}`;
      btn.setAttribute('aria-pressed', String(active));

      const tag = document.createElement('span');
      tag.className = 'mastery-lens-tag';
      tag.textContent = node.tag;
      const title = document.createElement('span');
      title.className = 'mastery-lens-title';
      title.textContent = node.title;
      btn.append(tag, title);

      btn.addEventListener('click', () => {
        sys2ActiveKeystone = idx;
        if (node.isKeystone) {
          sys2KeystoneFound = true;
          sfx.lock();
        } else {
          sfx.wobble();
        }
        els.sys2KeystoneNote.textContent = node.note;
        renderSys2KeystoneFinder(nodes);
      });
      els.sys2KeystoneGrid.appendChild(btn);
    });
    els.sys2KeystoneCount.textContent = sys2KeystoneFound ? 'Keystone found ✓' : 'Find keystone';
    els.sys2KeystoneCount.classList.toggle('is-explored', sys2KeystoneFound);
  }

  function renderSys2DelaySim(modes) {
    els.sys2DelayModes.innerHTML = '';
    const activeMode = modes[sys2DelayModeIdx] || modes[0];
    modes.forEach((m, idx) => {
      const active = idx === sys2DelayModeIdx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `delay-mode-btn ${m.id === 'damped' ? 'is-damped' : 'is-panic'}${active ? ' is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(active));
      btn.textContent = m.label;
      btn.addEventListener('click', () => {
        sys2DelayModeIdx = idx;
        if (m.id === 'damped') sfx.lock();
        else sfx.wobble();
        renderSys2DelaySim(modes);
      });
      els.sys2DelayModes.appendChild(btn);
    });

    els.sys2DelayBars.innerHTML = '';
    activeMode.bars.forEach((val, idx) => {
      const col = document.createElement('div');
      col.className = 'delay-wave-col';
      const bar = document.createElement('span');
      bar.className = `delay-wave-bar${activeMode.id === 'damped' ? ' is-damped' : ''}`;
      bar.style.height = `${Math.max(12, Math.round(val * 0.68))}px`;
      const lbl = document.createElement('span');
      lbl.className = 'delay-wave-lbl';
      lbl.textContent = `W${idx * 2 + 2}`;
      col.append(bar, lbl);
      els.sys2DelayBars.appendChild(col);
    });

    els.sys2DelayPill.textContent = activeMode.pill;
    els.sys2DelayPill.classList.toggle('is-explored', activeMode.id === 'damped');
    els.sys2DelayNote.textContent = activeMode.note;
  }

  function renderSys2ArchetypeInspector(loops) {
    els.sys2ArchetypeCards.innerHTML = '';
    loops.forEach((loop, idx) => {
      const active = sys2ActiveArchetype === idx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `limit-branch${active ? ' is-active' : ''}`;
      btn.setAttribute('aria-pressed', String(active));

      const cond = document.createElement('span');
      cond.className = 'limit-branch-cond';
      cond.textContent = loop.cond;
      const act = document.createElement('span');
      act.className = 'limit-branch-act';
      act.textContent = loop.action;
      btn.append(cond, act);

      btn.addEventListener('click', () => {
        sys2SeenArchetypes.add(loop.id);
        sys2ActiveArchetype = idx;
        if (loop.id === 'fundamental') sfx.lock();
        else sfx.click();
        els.sys2ArchetypeNote.textContent = loop.note;
        renderSys2ArchetypeInspector(loops);
      });
      els.sys2ArchetypeCards.appendChild(btn);
    });
    const allDone = sys2SeenArchetypes.size >= loops.length;
    els.sys2ArchetypeCount.textContent = allDone
      ? '3 / 3 loops ✓'
      : `${sys2SeenArchetypes.size} / ${loops.length} loops`;
    els.sys2ArchetypeCount.classList.toggle('is-explored', allDone);
  }

  function renderSys2CommonsMeter() {
    const rawFocus = Math.max(8, 100 - sys2CommonsSyncs * 18);
    const focusPct = sys2CommonsRuleOn ? Math.max(76, rawFocus) : rawFocus;
    const isHealthy = focusPct >= 65;

    els.sys2CommonsPill.textContent = sys2CommonsRuleOn
      ? `${focusPct}% protected ✓`
      : `${focusPct}% focus`;
    els.sys2CommonsPill.classList.toggle('is-explored', sys2CommonsRuleOn);
    els.sys2CommonsPct.textContent = `${focusPct}%`;
    els.sys2CommonsPct.classList.toggle('is-safe', isHealthy);
    els.sys2CommonsFill.style.width = `${focusPct}%`;
    els.sys2CommonsFill.classList.toggle('is-safe', isHealthy);

    if (els.btnSys2AddSync) {
      const atUnprotectedCap = !sys2CommonsRuleOn && sys2CommonsSyncs >= 6;
      els.btnSys2AddSync.textContent = atUnprotectedCap
        ? 'Reset Calendar (6/6 Full)'
        : '+ Add "Quick Sync"';
    }

    if (els.btnSys2CommonsRule) {
      els.btnSys2CommonsRule.setAttribute('aria-pressed', String(sys2CommonsRuleOn));
      els.btnSys2CommonsRule.textContent = sys2CommonsRuleOn
        ? 'Commons Rule Active ✓'
        : 'Apply Commons Rule';
    }

    if (sys2CommonsRuleOn) {
      els.sys2CommonsSub.textContent = sys2CommonsBlockedCount > 0
        ? `protected — ${sys2CommonsBlockedCount} extra sync ${sys2CommonsBlockedCount === 1 ? 'request' : 'requests'} batched outside maker mornings`
        : 'protected by no-meeting mornings & 90-day invite expiry';
      els.sys2CommonsNote.textContent = sys2CommonsBlockedCount > 0
        ? `Even as teammates try adding quick syncs, shared no-meeting boundaries batch them into afternoon windows and hold deep-work focus at ${focusPct}%!`
        : 'Clear shared boundaries absorb individual requests while keeping 76%+ of deep-work maker time intact!';
    } else if (sys2CommonsSyncs === 0) {
      els.sys2CommonsSub.textContent = 'uninterrupted maker blocks left across the team';
      els.sys2CommonsNote.textContent =
        'Tap "+ Add Quick Sync" a few times to watch rational individual invites fragment everyone’s shared focus pool.';
    } else if (focusPct <= 35) {
      els.sys2CommonsSub.textContent = `after ${sys2CommonsSyncs} "quick" invites — commons collapsed!`;
      els.sys2CommonsNote.textContent =
        'Tragedy of the Commons: nobody meant harm, yet zero 2-hour focus blocks remain. Tap "Apply Commons Rule" to govern the pool.';
    } else {
      els.sys2CommonsSub.textContent = `after ${sys2CommonsSyncs} "quick" invites across teammates`;
      els.sys2CommonsNote.textContent =
        `Each invite took 15 minutes from the sender—and fractured two hours across the team. Add another or apply the Commons Rule.`;
    }
  }

  function renderSys2MeadowsLadder(rungs) {
    els.sys2MeadowsRungs.innerHTML = '';
    rungs.forEach((rung, idx) => {
      const seen = sys2SeenMeadows.has(idx);
      const active = sys2ActiveMeadows === idx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `meadows-rung${rung.high ? ' is-high' : ''}${seen ? ' is-seen' : ''}${active ? ' is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(active));

      const num = document.createElement('span');
      num.className = 'meadows-rung-num';
      num.textContent = rung.num;
      const lbl = document.createElement('span');
      lbl.className = 'meadows-rung-label';
      lbl.textContent = rung.label;
      btn.append(num, lbl);

      btn.addEventListener('click', () => {
        sys2SeenMeadows.add(idx);
        sys2ActiveMeadows = idx;
        if (rung.high) sfx.lock();
        else sfx.click();
        els.sys2MeadowsNote.textContent = rung.note;
        renderSys2MeadowsLadder(rungs);
      });
      els.sys2MeadowsRungs.appendChild(btn);
    });
    const allDone = sys2SeenMeadows.size >= rungs.length;
    els.sys2MeadowsCount.textContent = allDone
      ? '6 / 6 explored ✓'
      : `${sys2SeenMeadows.size} / ${rungs.length} explored`;
    els.sys2MeadowsCount.classList.toggle('is-explored', allDone);
  }

  function renderBottleneckBars(bars) {
    els.sysThroughputBars.innerHTML = '';
    bars.forEach((b) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isFound = b.isBottleneck && sysBottleneckFound;
      const isTested = !b.isBottleneck && sysTestedBars.has(b.id);
      btn.className = `tbar-btn ${isFound ? 'is-found' : isTested ? 'is-tested' : ''}`;
      btn.setAttribute('aria-pressed', String(isFound || isTested));

      btn.innerHTML = `
        <span class="tbar-val">${b.rate}</span>
        <span class="tbar-col ${b.isBottleneck ? 'is-slow' : 'is-fast'}" aria-hidden="true"></span>
        <span class="tbar-name">${b.name}</span>
      `;

      btn.addEventListener('click', () => {
        if (b.isBottleneck) {
          sysBottleneckFound = true;
          sfx.lock();
          els.sysBottleneckNote.textContent =
            'Grill (15/hr) is the bottleneck! Raising the grill is the only way total restaurant output grows.';
        } else {
          sysTestedBars.add(b.id);
          sfx.wobble();
          els.sysBottleneckNote.textContent =
            `${b.name} already handles 40/hr—speeding it up leaves total kitchen output stuck at 15 meals/hr!`;
        }
        renderBottleneckBars(bars);
      });

      els.sysThroughputBars.appendChild(btn);
    });

    els.sysBottleneckCount.textContent = sysBottleneckFound
      ? 'Bottleneck found ✓'
      : 'Find bottleneck';
    els.sysBottleneckCount.classList.toggle('is-explored', sysBottleneckFound);
  }

  function renderSessionStaircase(stairs) {
    els.sysLeverageStairs.innerHTML = '';
    stairs.forEach((st, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const selected = idx === sysSelectedStairIdx;
      btn.className = `stair-btn ${selected ? (st.weak ? 'is-weak-selected' : 'is-selected') : ''}`;
      btn.dataset.step = String(idx);
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(selected));
      btn.innerHTML = `
        <span class="stair-num">${idx + 1}</span>
        <span class="stair-label">${st.level.replace(/^\d+\.\s*/, '')}</span>
      `;

      btn.addEventListener('click', () => {
        sysSelectedStairIdx = idx;
        sysExploredStairs.add(idx);
        if (st.weak) sfx.wobble();
        else sfx.lock();
        els.sysStaircaseNote.textContent = `${st.level} (${st.strength}): ${st.note}`;
        renderSessionStaircase(stairs);
      });

      els.sysLeverageStairs.appendChild(btn);
    });

    const allDone = sysExploredStairs.size >= stairs.length;
    els.sysStaircaseCount.textContent = allDone
      ? '4 / 4 explored ✓'
      : `${sysExploredStairs.size} / ${stairs.length} explored`;
    els.sysStaircaseCount.classList.toggle('is-explored', allDone);
  }

  function syncIcebergBar() {
    if (!els.icebergBar) return;
    const tiers = Array.from(els.icebergBar.querySelectorAll('.iceberg-tier'));
    tiers.forEach((tier, idx) => {
      tier.classList.toggle('is-revealed', idx < sysLayerIndex);
      tier.classList.toggle('is-ready', !sysLeverageLensActive && idx === sysLayerIndex);
    });
    els.icebergBar.classList.toggle('is-leverage-lens', sysLeverageLensActive);
  }

  function showSysAhaToast(message, variant) {
    els.sysAhaToast.className = `aha-toast is-${variant}`;
    els.sysAhaText.textContent = message;
    els.sysAhaToast.hidden = false;
  }

  function renderSystemsIcebergStage() {
    if (!activeSession || !isSystemsModule(activeSession.module)) return;
    const layers = activeSession.layers;

    syncIcebergBar();

    els.sysRows.innerHTML = '';
    layers.forEach((layerDef, idx) => {
      const mapped = sysMappedLayers[idx];
      const slot = document.createElement('div');
      slot.className = 'chain-row-slot';
      slot.dataset.rowIndex = String(idx);

      if (mapped) {
        slot.classList.add(idx === 2 ? 'is-filled-plus' : 'is-filled-minus');
      } else if (idx === sysLayerIndex) {
        slot.classList.add('is-current-row');
      }

      const meta = document.createElement('div');
      meta.className = 'chain-row-meta';
      const label = document.createElement('span');
      label.className = 'chain-row-label';
      label.textContent = layerDef.label;
      meta.appendChild(label);

      if (mapped) {
        const tag = document.createElement('span');
        tag.className = `valence-pill ${idx === 2 ? 'is-plus' : 'is-minus'}`;
        tag.textContent = mapped.tag;
        meta.appendChild(tag);
      }

      slot.appendChild(meta);

      if (mapped) {
        const text = document.createElement('div');
        text.className = 'chain-row-value';
        text.textContent = mapped.text;
        slot.appendChild(text);
      } else {
        const ph = document.createElement('div');
        ph.className = 'chain-row-placeholder';
        ph.textContent = idx === sysLayerIndex ? layerDef.prompt : 'Dive deeper to uncover this layer...';
        slot.appendChild(ph);
      }

      els.sysRows.appendChild(slot);
    });

    els.sysChoices.innerHTML = '';

    if (sysLayerIndex < layers.length) {
      const activeLayer = layers[sysLayerIndex];
      els.sysPrompt.textContent = activeLayer.prompt;
      els.sysStepPill.textContent = `Layer ${sysLayerIndex + 1} of ${layers.length}`;
      els.sysBottomBar.hidden = true;

      activeLayer.choices.forEach((choice) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chain-choice-btn';
        btn.textContent = choice.text;

        btn.addEventListener('click', () => {
          if (!choice.correct) {
            sfx.wobble();
            btn.classList.remove('is-wrong');
            void btn.offsetWidth;
            btn.classList.add('is-wrong');
            showSysAhaToast(choice.nudge || choice.feedback, 'nudge');
            return;
          }

          sfx.ripple(sysLayerIndex);
          sysMappedLayers.push(choice);
          sysLayerIndex += 1;
          showSysAhaToast(choice.aha, sysLayerIndex === 3 ? 'fact' : 'peel');
          renderSystemsIcebergStage();
          updateStageProgress();
        });

        els.sysChoices.appendChild(btn);
      });
    } else {
      els.sysPrompt.textContent = sysLeverageLensActive
        ? 'Leverage Point spotlighted — one small push changes the whole system'
        : 'All 3 iceberg layers uncovered — zoom into the Leverage Point';
      els.sysStepPill.textContent = '3 of 3 layers';
      els.sysBottomBar.hidden = false;
      els.btnZoomLeverageLabel.textContent = sysLeverageLensActive
        ? 'Choose your Systems move'
        : 'Zoom into the Leverage Point';
    }
  }

  function handleZoomLeverageClick() {
    if (!activeSession || !isSystemsModule(activeSession.module)) return;

    if (!sysLeverageLensActive) {
      sysLeverageLensActive = true;
      sfx.lock();
      els.sysBoard.classList.add('is-bottom-lens');
      syncIcebergBar();
      showSysAhaToast(activeSession.leverageInsight, 'fact');
      els.btnZoomLeverageLabel.textContent = 'Choose your Systems move';
      els.sysPrompt.textContent = 'Leverage Point spotlighted — change the system once';
      return;
    }

    openMoveStep();
  }

  // =========================================================================
  // Game Theory Stage (Part 1 & Part 2) + 10 Interactive Strategic Micro-Toys
  // =========================================================================

  let gtLayerIndex = 0;
  let gtMappedLayers = [];
  let gtShiftLensActive = false;
  let gtCheckedCells = new Set();
  let gtSeenHorizons = new Set();
  let gtSeenTft = new Set();
  let gtSeenStag = new Set();
  let gt2SolvedSignals = new Set();
  let gt2SeenCommit = new Set();
  let gt2SeenTurnstile = new Set();
  let gt2SeenMirror = new Set();

  function initGameTheoryStage(session) {
    gtLayerIndex = 0;
    gtMappedLayers = [];
    gtShiftLensActive = false;
    gtCheckedCells = new Set();
    gtSeenHorizons = new Set();
    gtSeenTft = new Set();
    gtSeenStag = new Set();
    gt2SolvedSignals = new Set();
    gt2SeenCommit = new Set();
    gt2SeenTurnstile = new Set();
    gt2SeenMirror = new Set();

    els.gtStageContextChip.textContent = session.domain;
    els.gtStageContextChip.classList.toggle('is-personal', session.domain === 'Personal');
    els.gtStageTitle.textContent = session.title;
    els.gtStageStory.textContent = session.story;
    els.gtGameText.textContent = session.gameLabel;
    els.gtBoard.classList.remove('is-bottom-lens');
    els.gtAhaToast.hidden = true;
    els.gtBottomBar.hidden = true;

    const toolBoxes = [
      [els.gtPieBox, 'pie'],
      [els.gtMatrixBox, 'matrix'],
      [els.gtHorizonBox, 'horizon'],
      [els.gtTftBox, 'tft'],
      [els.gtStagBox, 'stag'],
      [els.gt2SignalBox, 'signal'],
      [els.gt2CommitBox, 'commit'],
      [els.gt2AuctionBox, 'auction'],
      [els.gt2TurnstileBox, 'turnstile'],
      [els.gt2MirrorBox, 'mirror']
    ];
    toolBoxes.forEach(([box, name]) => {
      if (box) box.hidden = session.tool !== name;
    });

    [
      els.gtPieNote,
      els.gtMatrixNote,
      els.gtHorizonNote,
      els.gtTftNote,
      els.gtStagNote,
      els.gt2SignalNote,
      els.gt2CommitNote,
      els.gt2AuctionNote,
      els.gt2TurnstileNote,
      els.gt2MirrorNote
    ].forEach(resetToolNote);

    if (session.tool === 'pie' && session.pieModes) renderGtPieTool(session.pieModes);
    if (session.tool === 'matrix' && session.matrixCells) renderGtMatrixTool(session.matrixCells);
    if (session.tool === 'horizon' && session.horizonStops) renderGtHorizonTool(session.horizonStops);
    if (session.tool === 'tft' && session.tftStrategies) renderGtTftTool(session.tftStrategies);
    if (session.tool === 'stag' && session.stagRungs) renderGtStagTool(session.stagRungs);
    if (session.tool === 'signal' && session.signalItems) renderGt2SignalTool(session.signalItems);
    if (session.tool === 'commit' && session.commitLevels) renderGt2CommitTool(session.commitLevels);
    if (session.tool === 'auction') {
      if (els.gt2AuctionSlider) els.gt2AuctionSlider.value = '6';
      updateGt2AuctionSlider(6);
    }
    if (session.tool === 'turnstile' && session.turnstileOptions) renderGt2TurnstileTool(session.turnstileOptions);
    if (session.tool === 'mirror' && session.mirrorLevels) renderGt2MirrorTool(session.mirrorLevels);

    renderGtBoard();
  }

  function renderGtPieTool(modes) {
    els.gtPieModes.innerHTML = '';
    els.gtPiePill.textContent = 'Compare frames';
    modes.forEach((m, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `delay-mode-btn ${idx === 0 ? 'is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.textContent = m.label;
      btn.addEventListener('click', () => {
        els.gtPieModes.querySelectorAll('.delay-mode-btn').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        els.gtPiePill.textContent = m.pill;
        els.gtPieNote.textContent = m.note;
        if (m.id === 'grow') sfx.lock();
        else sfx.click();
      });
      els.gtPieModes.appendChild(btn);
    });
  }

  function renderGtMatrixTool(cells) {
    els.gtMatrixGrid.innerHTML = '';
    els.gtMatrixCount.textContent = `0 / ${cells.length} checked`;
    cells.forEach((cell) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `gt-matrix-cell ${cell.kind === 'nash' ? 'is-nash' : cell.kind === 'optimal' ? 'is-optimal' : ''}`;
      btn.innerHTML = `
        <span class="gt-matrix-tag"></span>
        <span class="gt-matrix-title"></span>
        <span class="gt-matrix-payoff"></span>
      `;
      btn.querySelector('.gt-matrix-tag').textContent = cell.tag;
      btn.querySelector('.gt-matrix-title').textContent = cell.title;
      btn.querySelector('.gt-matrix-payoff').textContent = cell.payoff;
      btn.addEventListener('click', () => {
        els.gtMatrixGrid.querySelectorAll('.gt-matrix-cell').forEach((c) => c.classList.remove('is-active'));
        btn.classList.add('is-active');
        gtCheckedCells.add(cell.id);
        els.gtMatrixCount.textContent = `${gtCheckedCells.size} / ${cells.length} checked`;
        els.gtMatrixNote.textContent = cell.note;
        if (cell.kind === 'nash') sfx.wobble();
        else sfx.lock();
      });
      els.gtMatrixGrid.appendChild(btn);
    });
  }

  function renderGtHorizonTool(stops) {
    els.gtHorizonRow.innerHTML = '';
    els.gtHorizonCount.textContent = `0 / ${stops.length} tested`;
    stops.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dial-btn';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', 'false');
      btn.innerHTML = `<span class="dial-time"></span><span class="dial-sub"></span>`;
      btn.querySelector('.dial-time').textContent = st.label;
      btn.querySelector('.dial-sub').textContent = st.sub;
      btn.addEventListener('click', () => {
        els.gtHorizonRow.querySelectorAll('.dial-btn').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        gtSeenHorizons.add(st.id);
        els.gtHorizonCount.textContent = `${gtSeenHorizons.size} / ${stops.length} tested`;
        els.gtHorizonNote.textContent = st.note;
        if (st.id === 'many') sfx.lock();
        else sfx.click();
      });
      els.gtHorizonRow.appendChild(btn);
    });
  }

  function renderGtTftTool(strategies) {
    els.gtTftGrid.innerHTML = '';
    els.gtTftCount.textContent = `0 / ${strategies.length} compared`;
    strategies.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mastery-lens-btn';
      btn.innerHTML = `<span class="lens-tag"></span><span class="lens-title"></span>`;
      btn.querySelector('.lens-tag').textContent = st.tag;
      btn.querySelector('.lens-title').textContent = st.title;
      btn.addEventListener('click', () => {
        els.gtTftGrid.querySelectorAll('.mastery-lens-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        gtSeenTft.add(st.id);
        els.gtTftCount.textContent = `${gtSeenTft.size} / ${strategies.length} compared`;
        els.gtTftNote.textContent = st.note;
        if (st.id === 'tft') sfx.lock();
        else sfx.click();
      });
      els.gtTftGrid.appendChild(btn);
    });
  }

  function renderGtStagTool(rungs) {
    els.gtStagStairs.innerHTML = '';
    els.gtStagCount.textContent = `0 / ${rungs.length} rungs`;
    rungs.forEach((r) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stair-btn';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', 'false');
      btn.innerHTML = `<span class="stair-num"></span><span class="stair-label"></span>`;
      btn.querySelector('.stair-num').textContent = r.num;
      btn.querySelector('.stair-label').textContent = r.label;
      btn.addEventListener('click', () => {
        els.gtStagStairs.querySelectorAll('.stair-btn').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-selected', String(active));
        });
        gtSeenStag.add(r.id);
        els.gtStagCount.textContent = `${gtSeenStag.size} / ${rungs.length} rungs`;
        els.gtStagNote.textContent = `${r.title}: ${r.note}`;
        if (r.id === 'leap') sfx.lock();
        else sfx.click();
      });
      els.gtStagStairs.appendChild(btn);
    });
  }

  function renderGt2SignalTool(items) {
    els.gt2SignalList.innerHTML = '';
    els.gt2SignalCount.textContent = `0 / ${items.length} sorted`;
    items.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'frhg-row';
      const txt = document.createElement('span');
      txt.className = 'frhg-text';
      txt.textContent = item.text;
      const pills = document.createElement('div');
      pills.className = 'frhg-pills';
      [
        { key: 'cheap', label: 'Cheap' },
        { key: 'costly', label: 'Costly' }
      ].forEach((opt) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'frhg-pill';
        b.textContent = opt.label;
        b.addEventListener('click', () => {
          const ok = opt.key === item.correct;
          pills.querySelectorAll('.frhg-pill').forEach((p) => p.classList.remove('is-selected', 'is-wrong'));
          b.classList.add(ok ? 'is-selected' : 'is-wrong');
          if (ok) {
            gt2SolvedSignals.add(item.id);
            li.classList.add('is-solved');
            sfx.lock();
          } else {
            sfx.wobble();
          }
          els.gt2SignalCount.textContent = `${gt2SolvedSignals.size} / ${items.length} sorted`;
          els.gt2SignalNote.textContent = item.note;
        });
        pills.appendChild(b);
      });
      li.append(txt, pills);
      els.gt2SignalList.appendChild(li);
    });
  }

  function renderGt2CommitTool(levels) {
    els.gt2CommitStairs.innerHTML = '';
    els.gt2CommitCount.textContent = `0 / ${levels.length} levels`;
    levels.forEach((lv) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stair-btn';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', 'false');
      btn.innerHTML = `<span class="stair-num"></span><span class="stair-label"></span>`;
      btn.querySelector('.stair-num').textContent = lv.num;
      btn.querySelector('.stair-label').textContent = lv.label;
      btn.addEventListener('click', () => {
        els.gt2CommitStairs.querySelectorAll('.stair-btn').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-selected', String(active));
        });
        gt2SeenCommit.add(lv.id);
        els.gt2CommitCount.textContent = `${gt2SeenCommit.size} / ${levels.length} levels`;
        els.gt2CommitNote.textContent = `${lv.title}: ${lv.note}`;
        if (lv.id === 'burned') sfx.lock();
        else sfx.click();
      });
      els.gt2CommitStairs.appendChild(btn);
    });
  }

  function updateGt2AuctionSlider(biddersRaw) {
    const n = Math.max(2, Math.min(12, Number(biddersRaw) || 6));
    const overpayK = Math.round(90 * ((n - 1) / (n + 1)) * 1.12);
    const bidK = 500 + overpayK;
    const pctOver = ((overpayK / 500) * 100).toFixed(1);
    els.gt2AuctionPill.textContent = `${n} bidders`;
    els.gt2AuctionVal.textContent = `$${bidK}k`;
    els.gt2AuctionVal.classList.toggle('is-safe', n <= 3);
    els.gt2AuctionSub.textContent = `expected winning bid (+${pctOver}% overpayment above $500k true value)`;
    const fillPct = Math.min(100, Math.round((overpayK / 95) * 100));
    els.gt2AuctionFill.style.width = `${fillPct}%`;
    els.gt2AuctionFill.classList.toggle('is-safe', n <= 3);
    els.gt2AuctionNote.textContent =
      n >= 8
        ? `Danger zone (${n} bidders): beating ${n - 1} rivals almost guarantees the winning bid overshot by ~$${overpayK}k—shade your cap hard!`
        : n <= 3
        ? `Small room (${n} bidders): overpayment pressure is lower (+$${overpayK}k), yet a real inspection still protects you.`
        : `Crowded bid (${n} bidders): winning signals ${n - 1} other bidders valued it lower—shade your bid down by ~$${overpayK}k.`;
  }

  function renderGt2TurnstileTool(options) {
    els.gt2TurnstileGrid.innerHTML = '';
    els.gt2TurnstileCount.textContent = `0 / ${options.length} tested`;
    options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mastery-lens-btn';
      btn.innerHTML = `<span class="lens-tag"></span><span class="lens-title"></span>`;
      btn.querySelector('.lens-tag').textContent = opt.tag;
      btn.querySelector('.lens-title').textContent = opt.title;
      btn.addEventListener('click', () => {
        els.gt2TurnstileGrid.querySelectorAll('.mastery-lens-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        gt2SeenTurnstile.add(opt.id);
        els.gt2TurnstileCount.textContent = `${gt2SeenTurnstile.size} / ${options.length} tested`;
        els.gt2TurnstileNote.textContent = opt.note;
        if (opt.id === 'turnstile' || opt.id === 'pods') sfx.lock();
        else sfx.wobble();
      });
      els.gt2TurnstileGrid.appendChild(btn);
    });
  }

  function renderGt2MirrorTool(levels) {
    els.gt2MirrorGrid.innerHTML = '';
    els.gt2MirrorCount.textContent = `0 / ${levels.length} explored`;
    levels.forEach((lv) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mastery-lens-btn';
      btn.innerHTML = `<span class="lens-tag"></span><span class="lens-title"></span>`;
      btn.querySelector('.lens-tag').textContent = lv.tag;
      btn.querySelector('.lens-title').textContent = lv.title;
      btn.addEventListener('click', () => {
        els.gt2MirrorGrid.querySelectorAll('.mastery-lens-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        gt2SeenMirror.add(lv.id);
        els.gt2MirrorCount.textContent = `${gt2SeenMirror.size} / ${levels.length} explored`;
        els.gt2MirrorNote.textContent = lv.note;
        if (lv.id === 'anchor' || lv.id === 'l0') sfx.lock();
        else sfx.click();
      });
      els.gt2MirrorGrid.appendChild(btn);
    });
  }

  function syncGtBoardBar() {
    const steps = Array.from(els.gtBoardBar.querySelectorAll('.gt-board-step'));
    steps.forEach((el, idx) => {
      const done = idx < gtLayerIndex;
      const active = idx === gtLayerIndex || (gtLayerIndex >= 3 && idx === 2);
      el.classList.toggle('is-done', done);
      el.classList.toggle('is-active', active && !done);
    });
  }

  function showGtAhaToast(message, variant = 'fact') {
    els.gtAhaToast.className = `aha-toast is-${variant}`;
    els.gtAhaText.textContent = message;
    els.gtAhaToast.hidden = false;
  }

  function renderGtBoard() {
    if (!activeSession || !isGameTheoryModule(activeSession.module)) return;
    syncGtBoardBar();
    updateStageProgress();

    els.gtRows.innerHTML = '';
    gtMappedLayers.forEach((mapped, idx) => {
      const row = document.createElement('div');
      row.className = `chain-row-card ${idx === 2 ? 'is-bottom-row' : ''}`;
      row.innerHTML = `
        <div class="chain-row-top">
          <span class="chain-row-label"></span>
          <span class="chain-valence-badge is-pos"></span>
        </div>
        <p class="chain-row-text"></p>
      `;
      row.querySelector('.chain-row-label').textContent = mapped.label;
      row.querySelector('.chain-valence-badge').textContent = mapped.tag;
      row.querySelector('.chain-row-text').textContent = mapped.text;
      els.gtRows.appendChild(row);
    });

    if (gtLayerIndex < activeSession.layers.length) {
      const current = activeSession.layers[gtLayerIndex];
      els.gtPrompt.textContent = current.prompt;
      els.gtStepPill.textContent = `Move ${gtLayerIndex + 1} of ${activeSession.layers.length}`;
      els.gtChoices.innerHTML = '';
      els.gtBottomBar.hidden = true;

      current.choices.forEach((choice) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chain-choice-btn';
        btn.innerHTML = `<span class="chain-choice-text"></span><span class="chain-choice-tag"></span>`;
        btn.querySelector('.chain-choice-text').textContent = choice.text;
        btn.querySelector('.chain-choice-tag').textContent = choice.tag;
        btn.addEventListener('click', () => {
          if (!choice.correct) {
            sfx.wobble();
            btn.classList.remove('is-wrong');
            void btn.offsetWidth;
            btn.classList.add('is-wrong');
            showGtAhaToast(choice.nudge, 'habit');
            return;
          }
          sfx.ripple(gtLayerIndex);
          gtMappedLayers.push({
            label: current.label,
            tag: choice.tag,
            text: choice.text
          });
          gtLayerIndex += 1;
          showGtAhaToast(choice.aha, 'fact');
          renderGtBoard();
        });
        els.gtChoices.appendChild(btn);
      });
    } else {
      els.gtPrompt.textContent = 'Board mapped — inspect the game-changing move';
      els.gtStepPill.textContent = '3 of 3 mapped';
      els.gtChoices.innerHTML = '';
      els.gtBottomBar.hidden = false;
      els.btnGtShiftLabel.textContent = gtShiftLensActive
        ? 'Choose your winning move'
        : 'Spot the game-changing shift';
    }
  }

  function handleGtShiftClick() {
    if (!activeSession || !isGameTheoryModule(activeSession.module)) return;
    if (!gtShiftLensActive) {
      gtShiftLensActive = true;
      sfx.lock();
      els.gtBoard.classList.add('is-bottom-lens');
      syncGtBoardBar();
      showGtAhaToast(activeSession.gameInsight, 'fact');
      els.btnGtShiftLabel.textContent = 'Choose your winning move';
      els.gtPrompt.textContent = 'Strategic edge locked — pick your move';
      return;
    }
    openMoveStep();
  }

  function closeSessionModal() {
    clearSessionTransitionTimer();
    peelAnimating = false;
    els.sessionModal.hidden = true;
    document.body.classList.remove('modal-open');
    activeSession = null;
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function updateStageProgress() {
    if (!activeSession) return;
    let progress = 0.12;
    if (isGameTheoryModule(activeSession.module)) {
      const totalSteps = activeSession.layers.length + 2;
      progress = gtLayerIndex / totalSteps;
      if (!els.viewMove.hidden) progress = (activeSession.layers.length + 1) / totalSteps;
      if (!els.viewShare.hidden) progress = 1;
    } else if (isSystemsModule(activeSession.module)) {
      const totalSteps = activeSession.layers.length + 2;
      progress = sysLayerIndex / totalSteps;
      if (!els.viewMove.hidden) progress = (activeSession.layers.length + 1) / totalSteps;
      if (!els.viewShare.hidden) progress = 1;
    } else if (isSecondOrderModule(activeSession.module)) {
      const totalSteps = activeSession.rows.length + 2;
      progress = soRowIndex / totalSteps;
      if (!els.viewMove.hidden) progress = (activeSession.rows.length + 1) / totalSteps;
      if (!els.viewShare.hidden) progress = 1;
    } else {
      const totalSteps = activeSession.blocks.length + 2;
      const cleared = activeSession.blocks.length - remainingBlocks.length;
      progress = cleared / totalSteps;
      if (!els.viewMove.hidden) progress = (activeSession.blocks.length + 1) / totalSteps;
      if (!els.viewShare.hidden) progress = 1;
    }
    els.stageProgressFill.style.width = `${Math.max(10, Math.round(progress * 100))}%`;
  }

  function renderClayStack() {
    els.clayStack.innerHTML = '';
    const count = remainingBlocks.length;
    els.blocksRemainingPill.textContent =
      count === 1 ? '1 block left' : `${count} blocks left`;

    remainingBlocks.forEach((block, idx) => {
      const div = document.createElement('div');
      div.className = `clay-block tone-${block.tone} ${idx === 0 ? 'is-active' : 'is-queued'}`;
      div.setAttribute('role', 'listitem');
      div.dataset.blockId = block.id;
      div.textContent = block.text;
      els.clayStack.appendChild(div);
    });
  }

  function renderBedrockTray() {
    els.bedrockSlots.innerHTML = '';
    if (keptFacts.length === 0) {
      const empty = document.createElement('span');
      empty.className = 'bedrock-empty';
      empty.textContent = 'Facts you keep lock in here';
      els.bedrockSlots.appendChild(empty);
      return;
    }

    keptFacts.forEach((fact) => {
      const chip = document.createElement('div');
      chip.className = 'bedrock-chip';
      chip.innerHTML = `${CHECK_SM_SVG}<span></span>`;
      chip.querySelector('span').textContent = fact.text;
      els.bedrockSlots.appendChild(chip);
    });
  }

  function showAhaToast(message, variant) {
    els.ahaToast.className = `aha-toast is-${variant}`;
    els.ahaText.textContent = message;
    els.ahaToast.hidden = false;
  }

  function handleBlockDecision(choice) {
    if (!activeSession || !isFirstPrinciplesModule(activeSession.module) || peelAnimating || remainingBlocks.length === 0) return;

    const current = remainingBlocks[0];
    const activeCardEl = els.clayStack.querySelector('.clay-block.is-active');
    if (!activeCardEl) return;

    const isCorrect = current.kind === choice;

    if (!isCorrect) {
      sfx.wobble();
      activeCardEl.classList.remove('is-wobble');
      void activeCardEl.offsetWidth;
      activeCardEl.classList.add('is-wobble');

      if (choice === 'habit') {
        showAhaToast(
          'Hold on—that one is actually solid ground. Try keeping it as a fact.',
          'nudge'
        );
      } else {
        showAhaToast(
          'Look closer—is that a hard fact, or just a habit people copy? Try peeling it.',
          'nudge'
        );
      }
      return;
    }

    peelAnimating = true;
    els.btnPeelHabit.disabled = true;
    els.btnKeepFact.disabled = true;

    if (choice === 'habit') {
      sfx.pop();
      showAhaToast(current.aha, 'peel');
      const dirClass = peelSideToggle ? 'is-peeling-right' : 'is-peeling-left';
      peelSideToggle = !peelSideToggle;
      activeCardEl.classList.add(dirClass);

      clearSessionTransitionTimer();
      sessionTransitionTimer = window.setTimeout(() => {
        sessionTransitionTimer = null;
        if (!activeSession) return;
        remainingBlocks.shift();
        finishBlockStep();
      }, prefersReducedMotion() ? 60 : 440);
    } else {
      sfx.lock();
      showAhaToast(current.aha, 'fact');
      activeCardEl.classList.add('is-locking');
      els.bedrockTray.classList.add('is-glowing');

      clearSessionTransitionTimer();
      sessionTransitionTimer = window.setTimeout(() => {
        sessionTransitionTimer = null;
        if (!activeSession) return;
        keptFacts.push(current);
        remainingBlocks.shift();
        renderBedrockTray();
        finishBlockStep();
      }, prefersReducedMotion() ? 60 : 380);
    }
  }

  function finishBlockStep() {
    peelAnimating = false;
    renderClayStack();
    updateStageProgress();

    if (remainingBlocks.length === 0) {
      clearSessionTransitionTimer();
      sessionTransitionTimer = window.setTimeout(() => {
        sessionTransitionTimer = null;
        openMoveStep();
      }, prefersReducedMotion() ? 60 : 520);
    } else {
      els.btnPeelHabit.disabled = false;
      els.btnKeepFact.disabled = false;
    }
  }

  function openMoveStep() {
    if (!activeSession) return;
    els.viewPeel.hidden = true;
    els.viewChain.hidden = true;
    els.viewSystem.hidden = true;
    if (els.viewGame) els.viewGame.hidden = true;
    els.viewMove.hidden = false;
    els.moveFeedback.hidden = true;
    updateStageProgress();

    els.lockedFactsBar.innerHTML = '';

    if (isGameTheoryModule(activeSession.module)) {
      els.moveStageHeading.textContent =
        activeSession.module === 'game-theory-part-2'
          ? 'Choose the Game Theory Mastery move'
          : 'Choose the Game Theory move';
      els.moveStageStory.textContent =
        'Reading both players’ incentives clearly, which move changes the game in your favor?';

      const trapLayer = gtMappedLayers[1];
      const shiftLayer = gtMappedLayers[2];
      [
        { label: 'Incentive trap', text: trapLayer ? trapLayer.text : '' },
        { label: 'Game shift', text: shiftLayer ? shiftLayer.text : '' }
      ].forEach((entry) => {
        if (!entry.text) return;
        const row = document.createElement('div');
        row.className = 'locked-fact-line';
        row.innerHTML = `${CHECK_SM_SVG}<span></span>`;
        row.querySelector('span').textContent = `${entry.label}: ${entry.text}`;
        els.lockedFactsBar.appendChild(row);
      });
    } else if (isSystemsModule(activeSession.module)) {
      els.moveStageHeading.textContent =
        activeSession.module === 'systems-thinking-part-2'
          ? 'Choose the Systems Mastery move'
          : 'Choose the Systems move';
      els.moveStageStory.textContent =
        'Starting from the hidden structure and leverage point, which one-time change fixes the pattern for good?';

      const loopLayer = sysMappedLayers[1];
      const levLayer = sysMappedLayers[2];
      [
        { label: 'Hidden structure', text: loopLayer ? loopLayer.text : '' },
        { label: 'Leverage point', text: levLayer ? levLayer.text : '' }
      ].forEach((entry) => {
        if (!entry.text) return;
        const row = document.createElement('div');
        row.className = 'locked-fact-line';
        row.innerHTML = `${CHECK_SM_SVG}<span></span>`;
        row.querySelector('span').textContent = `${entry.label}: ${entry.text}`;
        els.lockedFactsBar.appendChild(row);
      });
    } else if (isSecondOrderModule(activeSession.module)) {
      els.moveStageHeading.textContent =
        activeSession.module === 'second-order-part-2'
          ? 'Choose the Second-Order Mastery move'
          : 'Choose the Second-Order move';
      els.moveStageStory.textContent =
        'Reading the bottom row first, which move sets up better 2nd- and 3rd-order ripples?';

      const bottomRow = soMappedRows[soMappedRows.length - 1];
      const topRow = soMappedRows[0];
      [
        { label: 'Row 1 illusion', text: topRow ? topRow.text : '' },
        { label: 'Row 3 reality', text: bottomRow ? bottomRow.text : '' }
      ].forEach((entry) => {
        if (!entry.text) return;
        const row = document.createElement('div');
        row.className = 'locked-fact-line';
        row.innerHTML = `${CHECK_SM_SVG}<span></span>`;
        row.querySelector('span').textContent = `${entry.label}: ${entry.text}`;
        els.lockedFactsBar.appendChild(row);
      });
    } else {
      els.moveStageHeading.textContent = 'Build from solid ground';
      const factPhrase =
        keptFacts.length === 1
          ? 'this one fact'
          : keptFacts.length === 2
          ? 'these two facts'
          : keptFacts.length === 3
          ? 'these three facts'
          : `these ${keptFacts.length} facts`;
      els.moveStageStory.textContent = `You peeled away the noise. Starting only from ${factPhrase}, which move solves the real problem?`;

      keptFacts.forEach((fact) => {
        const row = document.createElement('div');
        row.className = 'locked-fact-line';
        row.innerHTML = `${CHECK_SM_SVG}<span></span>`;
        row.querySelector('span').textContent = fact.text;
        els.lockedFactsBar.appendChild(row);
      });
    }

    els.moveChoices.innerHTML = '';
    activeSession.moves.forEach((move, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'move-choice-btn';
      btn.innerHTML = `
        <span class="move-letter">${String.fromCharCode(65 + idx)}</span>
        <span class="move-choice-copy">
          <span class="move-choice-title"></span>
          <span class="move-choice-sub"></span>
        </span>
      `;
      btn.querySelector('.move-choice-title').textContent = move.title;
      btn.querySelector('.move-choice-sub').textContent = move.sub;

      btn.addEventListener('click', () => handleMovePick(move, btn));
      els.moveChoices.appendChild(btn);
    });
  }

  function handleMovePick(move, btnEl) {
    if (!activeSession) return;

    if (!move.correct) {
      sfx.wobble();
      btnEl.classList.remove('is-wrong');
      void btnEl.offsetWidth;
      btnEl.classList.add('is-wrong');
      els.moveFeedback.textContent = move.feedback;
      els.moveFeedback.hidden = false;
      return;
    }

    btnEl.classList.add('is-correct');
    Array.from(els.moveChoices.querySelectorAll('button')).forEach((b) => {
      b.disabled = true;
    });

    // Save progress immediately and record today's streak activity
    let newlyCompleted = false;
    if (activeSession.module === 'game-theory-part-2') {
      if (!state.completedGt2Ids.includes(activeSession.id)) {
        state.completedGt2Ids.push(activeSession.id);
        newlyCompleted = true;
      }
    } else if (activeSession.module === 'game-theory') {
      if (!state.completedGameTheoryIds.includes(activeSession.id)) {
        state.completedGameTheoryIds.push(activeSession.id);
        newlyCompleted = true;
      }
    } else if (activeSession.module === 'systems-thinking-part-2') {
      if (!state.completedSys2Ids.includes(activeSession.id)) {
        state.completedSys2Ids.push(activeSession.id);
        newlyCompleted = true;
      }
    } else if (activeSession.module === 'systems-thinking') {
      if (!state.completedSystemsIds.includes(activeSession.id)) {
        state.completedSystemsIds.push(activeSession.id);
        newlyCompleted = true;
      }
    } else if (activeSession.module === 'second-order-part-2') {
      if (!state.completedSo2Ids.includes(activeSession.id)) {
        state.completedSo2Ids.push(activeSession.id);
        newlyCompleted = true;
      }
    } else if (activeSession.module === 'second-order') {
      if (!state.completedSecondOrderIds.includes(activeSession.id)) {
        state.completedSecondOrderIds.push(activeSession.id);
        newlyCompleted = true;
      }
    } else if (activeSession.module === 'first-principles-part-2') {
      if (!state.completedFp2Ids.includes(activeSession.id)) {
        state.completedFp2Ids.push(activeSession.id);
        newlyCompleted = true;
      }
    } else if (!state.completedIds.includes(activeSession.id)) {
      state.completedIds.push(activeSession.id);
      newlyCompleted = true;
    }

    const hadToday = state.activityDates.includes(getLocalDateKey());
    recordActivityToday();
    if (newlyCompleted || !hadToday) {
      saveState();
      renderAll();
    }

    sfx.celebrate();
    fireConfettiBurst();

    clearSessionTransitionTimer();
    sessionTransitionTimer = window.setTimeout(() => {
      sessionTransitionTimer = null;
      openShareStep();
    }, prefersReducedMotion() ? 60 : 420);
  }

  function openShareStep() {
    if (!activeSession) return;
    els.viewMove.hidden = true;
    els.viewShare.hidden = false;
    updateStageProgress();

    const isGT2 = activeSession.module === 'game-theory-part-2';
    const isGT = activeSession.module === 'game-theory';
    const isSys2 = activeSession.module === 'systems-thinking-part-2';
    const isSys = activeSession.module === 'systems-thinking';
    const isSO2 = activeSession.module === 'second-order-part-2';
    const isSO = activeSession.module === 'second-order';
    const isFP2 = activeSession.module === 'first-principles-part-2';
    const list = isGT2
      ? GT2_SESSIONS
      : isGT
      ? GT_SESSIONS
      : isSys2
      ? SYS2_SESSIONS
      : isSys
      ? SYS_SESSIONS
      : isSO2
      ? SO2_SESSIONS
      : isSO
      ? SO_SESSIONS
      : isFP2
      ? FP2_SESSIONS
      : FP_SESSIONS;
    const done = isGT2
      ? state.completedGt2Ids
      : isGT
      ? state.completedGameTheoryIds
      : isSys2
      ? state.completedSys2Ids
      : isSys
      ? state.completedSystemsIds
      : isSO2
      ? state.completedSo2Ids
      : isSO
      ? state.completedSecondOrderIds
      : isFP2
      ? state.completedFp2Ids
      : state.completedIds;
    const allDone = done.length >= list.length;

    if (isGT2) {
      els.celebrateTitle.textContent = allDone
        ? 'All 5 Game Theory Mastery stones complete'
        : `Game Theory Mastery stone ${activeSession.step} complete`;
      els.celebrateSub.textContent = allDone
        ? 'You mastered every Game Theory Part 2 case! Try the Strategic Mechanism Designer or preview Inversion.'
        : 'Your Daily Habit Ring moved forward. Save or share this strategy rule.';
      els.shareCardPill.textContent = `Game Theory II · ${activeSession.step} of ${list.length}`;
      els.shareCardCanvasArt.hidden = true;
      els.shareCardImg.hidden = false;
      els.shareCardImg.src = './assets/sunlit-gt2-hero.jpg';
      els.shareCardImg.alt =
        'An emerald matte-clay dais holding a coral auction gavel, a glowing butter-gold signal seal, a terracotta boat with flame beacon, and floating pastel mirror rings';
    } else if (isGT) {
      els.celebrateTitle.textContent = allDone
        ? 'All 5 Game Theory Part 1 stones complete'
        : `Game Theory stone ${activeSession.step} complete`;
      els.celebrateSub.textContent = allDone
        ? 'You unlocked Game Theory · Part 2 Mastery at the bottom of your path!'
        : 'Your Daily Habit Ring moved forward. Save or share this strategy rule.';
      els.shareCardPill.textContent = `Game Theory · ${activeSession.step} of ${list.length}`;
      els.shareCardCanvasArt.hidden = true;
      els.shareCardImg.hidden = false;
      els.shareCardImg.src = './assets/sunlit-gt-hero.jpg';
      els.shareCardImg.alt =
        'A sculpted matte-clay strategy board with a coral pawn and emerald pawn facing each other across a floating butter-gold segmented pie';
    } else if (isSys2) {
      els.celebrateTitle.textContent = allDone
        ? 'All 5 Systems Mastery stones complete'
        : `Systems Mastery stone ${activeSession.step} complete`;
      els.celebrateSub.textContent = allDone
        ? 'You mastered every Systems Part 2 case! Try the System Architecture Blueprint or preview Inversion.'
        : 'Your Daily Habit Ring moved forward. Save or share this systems rule.';
      els.shareCardPill.textContent = `Systems Thinking II · ${activeSession.step} of ${list.length}`;
      els.shareCardCanvasArt.hidden = true;
      els.shareCardImg.hidden = false;
      els.shareCardImg.src = './assets/sunlit-sys2-hero.jpg';
      els.shareCardImg.alt =
        'A matte-clay emerald triangular fulcrum supporting a sage balance beam where one butter-gold leverage sphere lifts a tall stack of coral clay blocks beside four ascending pastel stepping spheres';
    } else if (isSys) {
      els.celebrateTitle.textContent = allDone
        ? 'All 5 Systems Part 1 stones complete'
        : `Systems stone ${activeSession.step} complete`;
      els.celebrateSub.textContent = allDone
        ? 'You unlocked Systems Thinking · Part 2 Mastery at the bottom of your path!'
        : 'Your Daily Habit Ring moved forward. Save or share this rule.';
      els.shareCardPill.textContent = `Systems Thinking · ${activeSession.step} of ${list.length}`;
      els.shareCardCanvasArt.hidden = true;
      els.shareCardImg.hidden = false;
      els.shareCardImg.src = './assets/sunlit-systems-hero.jpg';
      els.shareCardImg.alt =
        'Floating coral, peach, butter-gold, and tangerine matte clay nodes linked in a glowing emerald loop';
    } else if (isSO2) {
      els.celebrateTitle.textContent = allDone
        ? 'All 5 Second-Order Mastery stones complete'
        : `Second-Order Mastery stone ${activeSession.step} complete`;
      els.celebrateSub.textContent = allDone
        ? 'You mastered Second-Order Part 2! Try the Decision Pre-Mortem Brief or jump to Systems Thinking.'
        : 'Your Daily Habit Ring moved forward. Save or share this rule.';
      els.shareCardPill.textContent = `Second-Order II · ${activeSession.step} of ${list.length}`;
      els.shareCardCanvasArt.hidden = true;
      els.shareCardImg.hidden = false;
      els.shareCardImg.src = './assets/sunlit-so2-hero.jpg';
      els.shareCardImg.alt =
        'Sculpted coral one-way clay archway and open butter-gold reversible doorway with a glowing emerald sphere floating above concentric ripple rings';
    } else if (isSO) {
      els.celebrateTitle.textContent = allDone
        ? 'All 5 Second-Order Part 1 stones complete'
        : `Ripple stone ${activeSession.step} complete`;
      els.celebrateSub.textContent = allDone
        ? 'You unlocked Second-Order Part 2 Mastery & Systems Thinking!'
        : 'Your Daily Habit Ring moved forward. Save or share this rule.';
      els.shareCardPill.textContent = `Second-Order · ${activeSession.step} of ${list.length}`;
      els.shareCardCanvasArt.hidden = true;
      els.shareCardImg.hidden = false;
      els.shareCardImg.src = './assets/sunlit-second-order-hero.jpg';
      els.shareCardImg.alt =
        'Floating warm coral, butter-gold, and emerald matte clay dominoes rippling above concentric emerald clay rings';
    } else if (isFP2) {
      els.celebrateTitle.textContent = allDone
        ? 'All 5 Part 2 Mastery stones complete'
        : `Mastery stone ${activeSession.step} locked in`;
      els.celebrateSub.textContent = allDone
        ? 'You completed First Principles Part 2! Try the One-Page Breakdown or jump to Second-Order Thinking.'
        : 'Your Daily Habit Ring moved forward. Keep or share this takeaway.';
      els.shareCardPill.textContent = `First Principles II · ${activeSession.step} of ${list.length}`;
      els.shareCardCanvasArt.hidden = true;
      els.shareCardImg.hidden = false;
      els.shareCardImg.src = './assets/sunlit-fp2-hero.jpg';
      els.shareCardImg.alt =
        'A floating coral matte-clay glider soaring above three stacked emerald, sage, and butter-gold foundational clay layers';
    } else {
      els.celebrateTitle.textContent = allDone
        ? 'All 5 Part 1 stones complete'
        : `Stone ${activeSession.step} locked in`;
      els.celebrateSub.textContent = allDone
        ? 'You unlocked First Principles Part 2 & Second-Order Thinking!'
        : 'Your Daily Habit Ring moved forward. Keep or share this takeaway.';
      els.shareCardPill.textContent = `First Principles · ${activeSession.step} of ${list.length}`;

      els.shareCardCanvasArt.hidden = true;
      els.shareCardImg.hidden = false;
      els.shareCardImg.src = './assets/sunlit-hero.jpg';
      els.shareCardImg.alt =
        'Sunlit Studio clay blocks floating above a glowing emerald foundation';
    }

    if (els.shareCardScene) {
      const shareSceneMode = isGT2
        ? 'game-theory-part-2'
        : isGT
        ? 'game-theory'
        : isSys2
        ? 'systems-thinking-part-2'
        : isSys
        ? 'systems-thinking'
        : isSO2
        ? 'second-order-part-2'
        : isSO
        ? 'second-order'
        : isFP2
        ? 'first-principles-part-2'
        : 'first-principles';
      els.shareCardScene.setAttribute('data-scene-mode', shareSceneMode);
      if (!els.shareCardScene.hasAttribute('data-rb-clay-scene')) {
        els.shareCardScene.setAttribute('data-rb-clay-scene', '');
      }
      if (typeof window.mountReactBits === 'function' && els.shareCardArt) {
        window.mountReactBits(els.shareCardArt);
      }
    }

    els.shareCardQuote.textContent = `“${activeSession.takeaway}”`;
    els.shareCardScenario.textContent = `${activeSession.domain} · ${activeSession.scenario}`;
    els.copyShareLabel.textContent = 'Copy text';
    els.savePngLabel.textContent = 'Save PNG card';

    const nextUnfinished = list.find((s) => !done.includes(s.id));
    if (nextUnfinished) {
      els.nextSessionLabel.textContent = `Next: Stone ${nextUnfinished.step}`;
      els.nextSessionBtn.dataset.nextId = nextUnfinished.id;
    } else {
      els.nextSessionLabel.textContent = 'Back to path';
      els.nextSessionBtn.dataset.nextId = '';
    }
  }

  // =========================================================================
  // Clipboard Helper & Viral Share Card PNG Export (<canvas>)
  // =========================================================================

  function copyPlainText(text, onSuccess) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => onSuccess(),
        () => fallbackCopyText(text, onSuccess)
      );
    } else {
      fallbackCopyText(text, onSuccess);
    }
  }

  function fallbackCopyText(text, onSuccess) {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      onSuccess();
    } catch (_err) {
      // Clipboard blocked
    }
    document.body.removeChild(area);
  }

  function copyShareTakeaway() {
    if (!activeSession) return;
    const isGT2 = activeSession.module === 'game-theory-part-2';
    const isGT = activeSession.module === 'game-theory';
    const isSys2 = activeSession.module === 'systems-thinking-part-2';
    const isSys = activeSession.module === 'systems-thinking';
    const isSO2 = activeSession.module === 'second-order-part-2';
    const isSO = activeSession.module === 'second-order';
    const isFP2 = activeSession.module === 'first-principles-part-2';
    const total = isGT2
      ? GT2_SESSIONS.length
      : isGT
      ? GT_SESSIONS.length
      : isSys2
      ? SYS2_SESSIONS.length
      : isSys
      ? SYS_SESSIONS.length
      : isSO2
      ? SO2_SESSIONS.length
      : isSO
      ? SO_SESSIONS.length
      : isFP2
      ? FP2_SESSIONS.length
      : FP_SESSIONS.length;
    const tag = isGT2
      ? 'Game Theory Part 2'
      : isGT
      ? 'Game Theory'
      : isSys2
      ? 'Systems Thinking Part 2'
      : isSys
      ? 'Systems Thinking'
      : isSO2
      ? 'Second-Order Part 2'
      : isSO
      ? 'Second-Order Thinking'
      : isFP2
      ? 'First Principles Part 2'
      : 'First Principles';
    const text = `Cairn (${activeSession.scenario}): "${activeSession.takeaway}" — ${tag} ${activeSession.step}/${total}`;

    copyPlainText(text, () => {
      sfx.lock();
      els.copyShareLabel.textContent = 'Copied text';
      window.setTimeout(() => {
        els.copyShareLabel.textContent = 'Copy text';
      }, 2200);
    });
  }

  function wrapCanvasLines(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let current = '';
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawFallbackClayArt(ctx, x, y, w, h) {
    const bgGrad = ctx.createLinearGradient(x, y, x, y + h);
    bgGrad.addColorStop(0, '#F8F1E7');
    bgGrad.addColorStop(1, '#F2E7D8');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(x, y, w, h);

    const cx = x + w / 2;
    const baseY = y + h - 78;
    ctx.fillStyle = '#1B7D56';
    ctx.beginPath();
    ctx.roundRect(cx - 110, baseY + 12, 220, 46, 20);
    ctx.fill();
    ctx.fillStyle = '#33A678';
    ctx.beginPath();
    ctx.roundRect(cx - 110, baseY, 220, 44, 20);
    ctx.fill();

    const blocks = [
      { dx: -95, dy: -120, bw: 92, bh: 74, rot: -0.14, top: '#FBB59D', lip: '#D1785B' },
      { dx: 18, dy: -145, bw: 86, bh: 74, rot: 0.12, top: '#FAD572', lip: '#CA9C2B' },
      { dx: -18, dy: -58, bw: 96, bh: 68, rot: -0.05, top: '#FF985C', lip: '#C95E24' },
      { dx: 112, dy: -74, bw: 66, bh: 56, rot: 0.2, top: '#F4A68C', lip: '#C46F55' }
    ];

    blocks.forEach((b) => {
      ctx.save();
      ctx.translate(cx + b.dx, baseY + b.dy);
      ctx.rotate(b.rot);
      ctx.fillStyle = b.lip;
      ctx.beginPath();
      ctx.roundRect(-b.bw / 2, -b.bh / 2 + 8, b.bw, b.bh, 18);
      ctx.fill();
      ctx.fillStyle = b.top;
      ctx.beginPath();
      ctx.roundRect(-b.bw / 2, -b.bh / 2, b.bw, b.bh, 18);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawSecondOrderDominoArt(ctx, x, y, w, h) {
    const bgGrad = ctx.createRadialGradient(x + w * 0.5, y + h * 0.42, 20, x + w * 0.5, y + h * 0.5, w * 0.65);
    bgGrad.addColorStop(0, '#FAF5EC');
    bgGrad.addColorStop(0.6, '#F4ECE0');
    bgGrad.addColorStop(1, '#EBE1D2');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(x, y, w, h);

    const cx = x + w / 2;
    const baseY = y + h * 0.78;

    // 3 concentric matte-clay emerald ripple rings
    const rings = [
      { rx: w * 0.34, ry: h * 0.13, color: '#2E8B67', alpha: 0.26, lw: 16 },
      { rx: w * 0.24, ry: h * 0.095, color: '#3FA87F', alpha: 0.44, lw: 14 },
      { rx: w * 0.14, ry: h * 0.058, color: '#5AC49A', alpha: 0.72, lw: 12 }
    ];
    rings.forEach((r) => {
      ctx.save();
      ctx.globalAlpha = r.alpha;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = r.lw;
      ctx.beginPath();
      ctx.ellipse(cx, baseY, r.rx, r.ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // 6 sculpted matte-clay domino tiles cascading in an arc
    const tiles = [
      { dx: -0.27, dy: -0.19, rot: 0.28, top: '#E88263', lip: '#BE5D42' },
      { dx: -0.16, dy: -0.25, rot: 0.22, top: '#F3B796', lip: '#C88966' },
      { dx: -0.05, dy: -0.29, rot: 0.14, top: '#F4C864', lip: '#C6972C' },
      { dx: 0.06, dy: -0.28, rot: 0.06, top: '#F28C4B', lip: '#C25F21' },
      { dx: 0.17, dy: -0.24, rot: -0.02, top: '#F5B73B', lip: '#BE8618' },
      { dx: 0.28, dy: -0.18, rot: -0.08, top: '#3FA87F', lip: '#217052' }
    ];

    const tw = Math.max(54, w * 0.072);
    const th = Math.max(96, h * 0.32);

    tiles.forEach((t) => {
      ctx.save();
      ctx.translate(cx + t.dx * w, baseY + t.dy * h);
      ctx.rotate(t.rot);
      ctx.fillStyle = t.lip;
      ctx.beginPath();
      ctx.roundRect(-tw / 2 + 6, -th / 2 + 8, tw, th, 14);
      ctx.fill();
      ctx.fillStyle = t.top;
      ctx.beginPath();
      ctx.roundRect(-tw / 2, -th / 2, tw, th, 14);
      ctx.fill();

      // Cream divider & pips
      ctx.fillStyle = 'rgba(255, 248, 240, 0.78)';
      ctx.beginPath();
      ctx.roundRect(-tw * 0.32, -2, tw * 0.64, 4, 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -th * 0.22, 5, 0, Math.PI * 2);
      ctx.arc(0, th * 0.22, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawSystemsLoopArt(ctx, x, y, w, h) {
    const bgGrad = ctx.createRadialGradient(x + w * 0.5, y + h * 0.48, 24, x + w * 0.5, y + h * 0.5, w * 0.65);
    bgGrad.addColorStop(0, '#FAF5EC');
    bgGrad.addColorStop(0.6, '#F4ECE0');
    bgGrad.addColorStop(1, '#EBE1D2');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(x, y, w, h);

    const cx = x + w / 2;
    const cy = y + h * 0.52;
    const rx = w * 0.25;
    const ry = h * 0.28;

    // Sculpted mint-cream orbital ring
    ctx.save();
    ctx.strokeStyle = '#C8DFD0';
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, -0.14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#3FA87F';
    ctx.lineWidth = 5;
    ctx.setLineDash([14, 16]);
    ctx.stroke();
    ctx.restore();

    // Central emerald stock hub
    ctx.fillStyle = '#1B7D56';
    ctx.beginPath();
    ctx.arc(cx, cy + 8, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3FA87F';
    ctx.beginPath();
    ctx.arc(cx, cy, 44, 0, Math.PI * 2);
    ctx.fill();

    // 4 warm matte-clay orbital nodes
    const nodes = [
      { a: -0.35, fill: '#E88263', lip: '#BE5D42' },
      { a: 1.25, fill: '#F3B796', lip: '#C88966' },
      { a: 2.8, fill: '#F4C864', lip: '#C6972C' },
      { a: 4.35, fill: '#F28C4B', lip: '#C25F21' }
    ];
    nodes.forEach((n) => {
      const nx = cx + Math.cos(n.a) * rx;
      const ny = cy + Math.sin(n.a) * ry;
      ctx.fillStyle = n.lip;
      ctx.beginPath();
      ctx.roundRect(nx - 26, ny - 20, 52, 48, 16);
      ctx.fill();
      ctx.fillStyle = n.fill;
      ctx.beginPath();
      ctx.roundRect(nx - 26, ny - 26, 52, 46, 16);
      ctx.fill();
    });
  }

  function renderShareCardCanvas(usePhoto) {
    const canvas = document.createElement('canvas');
    const W = 1200;
    const H = 820;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx || !activeSession) return null;

    const isGT2 = activeSession.module === 'game-theory-part-2';
    const isGT = activeSession.module === 'game-theory';
    const isSys2 = activeSession.module === 'systems-thinking-part-2';
    const isSys = activeSession.module === 'systems-thinking';
    const isSO2 = activeSession.module === 'second-order-part-2';
    const isSO = activeSession.module === 'second-order';
    const isFP2 = activeSession.module === 'first-principles-part-2';
    const total = isGT2
      ? GT2_SESSIONS.length
      : isGT
      ? GT_SESSIONS.length
      : isSys2
      ? SYS2_SESSIONS.length
      : isSys
      ? SYS_SESSIONS.length
      : isSO2
      ? SO2_SESSIONS.length
      : isSO
      ? SO_SESSIONS.length
      : isFP2
      ? FP2_SESSIONS.length
      : FP_SESSIONS.length;

    ctx.fillStyle = '#FFF8F0';
    ctx.fillRect(0, 0, W, H);

    const pad = 48;
    const cardW = W - pad * 2;
    const cardH = H - pad * 2;
    ctx.save();
    ctx.shadowColor = 'rgba(92, 58, 26, 0.14)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 18;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(pad, pad, cardW, cardH, 40);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(pad, pad, cardW, cardH, 40);
    ctx.clip();

    const artH = 385;
    const img = els.shareCardImg;
    if (usePhoto && img && img.complete && img.naturalWidth > 0) {
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = cardW / artH;
      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      if (imgRatio > boxRatio) {
        sw = img.naturalHeight * boxRatio;
        sx = (img.naturalWidth - sw) / 2;
      } else {
        sh = img.naturalWidth / boxRatio;
        sy = (img.naturalHeight - sh) * 0.54;
      }
      ctx.drawImage(img, sx, sy, sw, sh, pad, pad, cardW, artH);
    } else if (isSys || isSys2) {
      drawSystemsLoopArt(ctx, pad, pad, cardW, artH);
    } else if (isSO || isSO2) {
      drawSecondOrderDominoArt(ctx, pad, pad, cardW, artH);
    } else {
      drawFallbackClayArt(ctx, pad, pad, cardW, artH);
    }

    const pillText = `${
      isGT2
        ? 'Game Theory II'
        : isGT
        ? 'Game Theory'
        : isSys2
        ? 'Systems Thinking II'
        : isSys
        ? 'Systems Thinking'
        : isSO2
        ? 'Second-Order II'
        : isSO
        ? 'Second-Order'
        : isFP2
        ? 'First Principles II'
        : 'First Principles'
    } · ${activeSession.step} of ${total}`;
    ctx.font = '700 24px -apple-system, BlinkMacSystemFont, "SF Pro Rounded", system-ui, sans-serif';
    const pillW = ctx.measureText(pillText).width + 44;
    ctx.fillStyle = 'rgba(255, 248, 240, 0.94)';
    ctx.beginPath();
    ctx.roundRect(pad + 32, pad + 30, pillW, 48, 24);
    ctx.fill();
    ctx.fillStyle = '#156645';
    ctx.textBaseline = 'middle';
    ctx.fillText(pillText, pad + 54, pad + 55);

    const contentMaxW = cardW - 96;
    ctx.fillStyle = '#221F1C';
    ctx.textBaseline = 'top';
    let fontSize = 38;
    let lineH = 50;
    let maxLines = 4;
    ctx.font = `800 ${fontSize}px -apple-system, BlinkMacSystemFont, "SF Pro Rounded", system-ui, sans-serif`;
    let lines = wrapCanvasLines(ctx, `“${activeSession.takeaway}”`, contentMaxW);
    if (lines.length > maxLines) {
      fontSize = 31;
      lineH = 42;
      maxLines = 5;
      ctx.font = `800 ${fontSize}px -apple-system, BlinkMacSystemFont, "SF Pro Rounded", system-ui, sans-serif`;
      lines = wrapCanvasLines(ctx, `“${activeSession.takeaway}”`, contentMaxW);
    }
    const visibleLines = lines.slice(0, maxLines);
    if (lines.length > maxLines) {
      visibleLines[maxLines - 1] = truncateCanvasLine(ctx, visibleLines[maxLines - 1], contentMaxW);
    }
    let textY = pad + artH + (maxLines === 5 ? 34 : 44);
    visibleLines.forEach((line) => {
      ctx.fillText(line, pad + 48, textY, contentMaxW);
      textY += lineH;
    });

    const footerY = pad + cardH - 76;
    ctx.strokeStyle = 'rgba(94, 67, 42, 0.14)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad + 48, footerY - 16);
    ctx.lineTo(pad + cardW - 48, footerY - 16);
    ctx.stroke();

    ctx.font = '700 24px -apple-system, BlinkMacSystemFont, "SF Pro Rounded", system-ui, sans-serif';
    ctx.fillStyle = '#594E44';
    ctx.fillText(`${activeSession.domain} · ${activeSession.scenario}`, pad + 48, footerY + 10);

    const brandLabel = 'Cairn';
    const brandW = ctx.measureText(brandLabel).width;
    ctx.fillStyle = '#9A3F0E';
    ctx.fillText(brandLabel, pad + cardW - 48 - brandW, footerY + 10);

    ctx.restore();
    return canvas;
  }

  function downloadSharePng() {
    if (!activeSession) return;
    sfx.lock();

    let dataUrl = null;
    try {
      const c1 = renderShareCardCanvas(true);
      if (c1) dataUrl = c1.toDataURL('image/png');
    } catch (_securityErr) {
      const c2 = renderShareCardCanvas(false);
      if (c2) dataUrl = c2.toDataURL('image/png');
    }

    if (!dataUrl) {
      els.savePngLabel.textContent = 'Could not export';
      return;
    }

    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `cairn-${activeSession.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    els.savePngLabel.textContent = 'Saved PNG';
    window.setTimeout(() => {
      els.savePngLabel.textContent = 'Save PNG card';
    }, 2200);
  }

  // =========================================================================
  // Apply to My Life (First Principles) — 3-Step Visual Card-Stack Modal
  // =========================================================================

  let applyMode = 'work';
  let applyStep = 1;
  let applyFpGates = new Set();

  function updateApplyFpGateHint() {
    const count = applyFpGates.size;
    if (count === 0) {
      els.applyFpGateHint.classList.remove('is-worthy');
      els.applyFpGateHint.textContent =
        'None checked? Copy what works for small everyday tasks (like boiling an egg) and save your energy.';
    } else {
      els.applyFpGateHint.classList.add('is-worthy');
      els.applyFpGateHint.textContent =
        `${count} ${count === 1 ? 'gate' : 'gates'} checked—worth peeling down to First Principles.`;
    }
  }

  function renderApplyFiveQuestions() {
    els.applyFiveQPills.innerHTML = '';
    els.applyFiveQPrompt.textContent =
      'Tap any question to stress-test your biggest assumption above.';

    FIVE_BREAK_QUESTIONS.forEach((q) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'five-q-pill';
      btn.textContent = q.short;
      btn.addEventListener('click', () => {
        sfx.click();
        els.applyFiveQPills.querySelectorAll('.five-q-pill').forEach((p) => p.classList.remove('is-active'));
        btn.classList.add('is-active');
        els.applyFiveQPrompt.textContent = q.prompt;
      });
      els.applyFiveQPills.appendChild(btn);
    });
  }

  function syncApplyRuleBanner(bannerEl, eyebrowEl, quoteEl, prefillRule) {
    if (!bannerEl) return;
    if (prefillRule) {
      bannerEl.hidden = false;
      eyebrowEl.textContent = `Using Field Guide Rule #${prefillRule.num} · ${prefillRule.title}`;
      quoteEl.textContent = prefillRule.rule;
    } else {
      bannerEl.hidden = true;
      eyebrowEl.textContent = '';
      quoteEl.textContent = '';
    }
  }

  function openApplyModal(mode, triggerEl, prefillRule = null) {
    if (isGtPart2Active()) {
      openApplyGt2Modal(mode, triggerEl, prefillRule);
      return;
    }
    if (state.activeTopic === 'game-theory') {
      openApplyGtModal(mode, triggerEl, prefillRule);
      return;
    }
    if (isSysPart2Active()) {
      openApplySys2Modal(mode, triggerEl, prefillRule);
      return;
    }
    if (state.activeTopic === 'systems-thinking') {
      openApplySysModal(mode, triggerEl, prefillRule);
      return;
    }
    if (isSoPart2Active()) {
      openApplySo2Modal(mode, triggerEl, prefillRule);
      return;
    }
    if (state.activeTopic === 'second-order') {
      openApplySoModal(mode, triggerEl, prefillRule);
      return;
    }
    if (isFpPart2Active()) {
      openApplyFp2Modal(mode, triggerEl, prefillRule);
      return;
    }

    applyMode = mode === 'personal' ? 'personal' : 'work';
    applyStep = 1;
    applyFpGates = new Set();
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();

    syncApplyRuleBanner(els.applyRuleBanner, els.applyRuleEyebrow, els.applyRuleQuote, prefillRule);

    els.applyModeChip.textContent = applyMode === 'personal' ? 'Personal' : 'Work';
    els.applyModeChip.classList.toggle('is-personal', applyMode === 'personal');

    els.applyProblemInput.value = '';
    els.applyHabit1.value = '';
    els.applyHabit2.value = '';
    els.applyFactInput.value = '';
    els.applyMoveInput.value = '';
    els.applyTestInput.value = '';
    els.miniBlock1.textContent = 'Rule 1 ready to peel';
    els.miniBlock2.textContent = 'Rule 2 ready to peel';
    els.miniBlock1.classList.remove('is-filled');
    els.miniBlock2.classList.remove('is-filled');

    els.applyError1.hidden = true;
    els.applyError2.hidden = true;
    els.applyError3.hidden = true;

    els.applyFpGates.querySelectorAll('.gate-pill').forEach((btn) => {
      btn.setAttribute('aria-pressed', 'false');
    });
    updateApplyFpGateHint();
    renderApplyFiveQuestions();

    els.applyStarters.innerHTML = '';
    APPLY_STARTERS[applyMode].forEach((starter) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'starter-chip';
      btn.textContent = starter;
      btn.addEventListener('click', () => {
        sfx.click();
        els.applyProblemInput.value = starter;
        els.applyError1.hidden = true;
        els.applyStarters.querySelectorAll('.starter-chip').forEach((c) => c.classList.remove('is-picked'));
        btn.classList.add('is-picked');
      });
      els.applyStarters.appendChild(btn);
    });

    renderApplyStep();
    els.applyModal.hidden = false;
    document.body.classList.add('modal-open');
    els.applyProblemInput.focus();
  }

  function closeApplyModal() {
    els.applyModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function renderApplyStep() {
    els.applyStep1.hidden = applyStep !== 1;
    els.applyStep2.hidden = applyStep !== 2;
    els.applyStep3.hidden = applyStep !== 3;

    const dots = Array.from(els.applyStepDots.querySelectorAll('.step-dot'));
    dots.forEach((dot, idx) => {
      const n = idx + 1;
      dot.classList.toggle('is-current', n === applyStep);
      dot.classList.toggle('is-done', n < applyStep);
    });
  }

  function saveUserPeel() {
    const problem = els.applyProblemInput.value.trim();
    const habit1 = els.applyHabit1.value.trim();
    const habit2 = els.applyHabit2.value.trim();
    const fact = els.applyFactInput.value.trim();
    const move = els.applyMoveInput.value.trim();
    const test = els.applyTestInput.value.trim();

    if (!fact || !move) {
      els.applyError3.hidden = false;
      sfx.wobble();
      return;
    }

    const nowIso = new Date().toISOString();
    const entry = {
      id: makeEntryId('peel'),
      mode: applyMode,
      problem,
      gates: Array.from(applyFpGates),
      habits: [habit1, habit2].filter(Boolean),
      fact,
      move,
      test,
      createdAt: nowIso,
      updatedAt: nowIso
    };

    evictAndSlotWorkbench('savedPeels', entry);
    recordActivityToday();
    saveState();
    syncWorkbenchSave('savedPeels', entry);
    renderHeaderAndHero();
    renderSavedItems();

    sfx.celebrate();
    closeApplyModal();
  }

  // =========================================================================
  // Apply to Your Decision (Second-Order Thinking) — 3-Step Chain + 10-10-10
  // =========================================================================

  let applySoMode = 'work';
  let applySoStep = 1;
  let applySoValences = { 1: '+', 2: '-', 3: '-' };
  let applySoGates = new Set();

  function openApplySoModal(mode, triggerEl, prefillRule = null) {
    applySoMode = mode === 'personal' ? 'personal' : 'work';
    applySoStep = 1;
    applySoValences = { 1: '+', 2: '-', 3: '-' };
    applySoGates = new Set();
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();

    syncApplyRuleBanner(els.applySoRuleBanner, els.applySoRuleEyebrow, els.applySoRuleQuote, prefillRule);

    els.applySoModeChip.textContent = applySoMode === 'personal' ? 'Personal' : 'Work';
    els.applySoModeChip.classList.toggle('is-personal', applySoMode === 'personal');

    els.applySoDecision.value = '';
    els.applySoRow1.value = '';
    els.applySoRow2.value = '';
    els.applySoRow3.value = '';
    els.applySo10m.value = '';
    els.applySo10mo.value = '';
    els.applySo10y.value = '';
    els.applySoMove.value = '';

    els.applySoError1.hidden = true;
    els.applySoError2.hidden = true;
    els.applySoError3.hidden = true;

    // Reset gate pills
    els.applySoGates.querySelectorAll('.gate-pill').forEach((btn) => {
      btn.setAttribute('aria-pressed', 'false');
    });
    updateApplySoGateHint();

    // Reset valence buttons
    els.applySoModal.querySelectorAll('.valence-toggle').forEach((group) => {
      const rowNum = Number(group.dataset.row);
      const targetVal = applySoValences[rowNum];
      group.querySelectorAll('.val-btn').forEach((btn) => {
        const active = btn.dataset.val === targetVal;
        btn.classList.toggle('is-selected', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    });
    updateApplySoBottomPreview();

    // Populate starters
    els.applySoStarters.innerHTML = '';
    APPLY_SO_STARTERS[applySoMode].forEach((starter) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'starter-chip';
      btn.textContent = starter;
      btn.addEventListener('click', () => {
        sfx.click();
        els.applySoDecision.value = starter;
        els.applySoError1.hidden = true;
        els.applySoStarters.querySelectorAll('.starter-chip').forEach((c) => c.classList.remove('is-picked'));
        btn.classList.add('is-picked');
      });
      els.applySoStarters.appendChild(btn);
    });

    renderApplySoStep();
    els.applySoModal.hidden = false;
    document.body.classList.add('modal-open');
    els.applySoDecision.focus();
  }

  function closeApplySoModal() {
    els.applySoModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function renderApplySoStep() {
    els.applySoStep1.hidden = applySoStep !== 1;
    els.applySoStep2.hidden = applySoStep !== 2;
    els.applySoStep3.hidden = applySoStep !== 3;

    const dots = Array.from(els.applySoStepDots.querySelectorAll('.step-dot'));
    dots.forEach((dot, idx) => {
      const n = idx + 1;
      dot.classList.toggle('is-current', n === applySoStep);
      dot.classList.toggle('is-done', n < applySoStep);
    });
  }

  function updateApplySoGateHint() {
    const count = applySoGates.size;
    if (count === 0) {
      els.applySoGateHint.classList.remove('is-worthy');
      els.applySoGateHint.textContent =
        "None checked? Small everyday choices don't need deep mapping—decide quickly and save your energy.";
    } else {
      els.applySoGateHint.classList.add('is-worthy');
      els.applySoGateHint.textContent =
        `${count} ${count === 1 ? 'gate' : 'gates'} checked—worth mapping 3 rows forward.`;
    }
  }

  function updateApplySoBottomPreview() {
    const row3 = els.applySoRow3.value.trim();
    const val3 = applySoValences[3];
    const isMinus = val3 === '-';
    els.applySoBottomPreview.classList.toggle('is-warning', isMinus);
    if (!row3) {
      els.applySoBottomText.textContent =
        'Add Row 3 above to read your real long-term outcome first.';
    } else {
      els.applySoBottomText.textContent = `${isMinus ? 'Hidden cost (-)' : 'Compounding win (+)'}: ${row3}`;
    }
  }

  function saveUserChain() {
    const decision = els.applySoDecision.value.trim();
    const row1 = els.applySoRow1.value.trim();
    const row2 = els.applySoRow2.value.trim();
    const row3 = els.applySoRow3.value.trim();
    const h10m = els.applySo10m.value.trim();
    const h10mo = els.applySo10mo.value.trim();
    const h10y = els.applySo10y.value.trim();
    const move = els.applySoMove.value.trim();

    if (!move) {
      els.applySoError3.hidden = false;
      sfx.wobble();
      return;
    }

    const nowIso = new Date().toISOString();
    const entry = {
      id: makeEntryId('chain'),
      mode: applySoMode,
      decision,
      gates: Array.from(applySoGates),
      row1,
      val1: applySoValences[1],
      row2,
      val2: applySoValences[2],
      row3,
      val3: applySoValences[3],
      h10m,
      h10mo,
      h10y,
      move,
      createdAt: nowIso,
      updatedAt: nowIso
    };

    evictAndSlotWorkbench('savedChains', entry);
    recordActivityToday();
    saveState();
    syncWorkbenchSave('savedChains', entry);
    renderHeaderAndHero();
    renderSavedItems();

    sfx.celebrate();
    closeApplySoModal();
  }

  // =========================================================================
  // Apply to Your Own System (Systems Thinking) — 3-Step Workbench Modal
  // =========================================================================

  let applySysMode = 'work';
  let applySysStep = 1;
  let applySysLevel = 'Rules';

  function openApplySysModal(mode, triggerEl, prefillRule = null) {
    applySysMode = mode === 'personal' ? 'personal' : 'work';
    applySysStep = 1;
    applySysLevel = 'Rules';
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();

    syncApplyRuleBanner(els.applySysRuleBanner, els.applySysRuleEyebrow, els.applySysRuleQuote, prefillRule);

    els.applySysModeChip.textContent = applySysMode === 'personal' ? 'Personal' : 'Work';
    els.applySysModeChip.classList.toggle('is-personal', applySysMode === 'personal');

    els.applySysProblem.value = '';
    els.applySysStock.value = '';
    els.applySysInflow.value = '';
    els.applySysOutflow.value = '';
    els.applySysBottleneck.value = '';
    els.applySysMove.value = '';

    els.applySysError1.hidden = true;
    els.applySysError2.hidden = true;
    els.applySysError3.hidden = true;

    syncApplySysStairs();

    els.applySysStarters.innerHTML = '';
    APPLY_SYS_STARTERS[applySysMode].forEach((starter) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'starter-chip';
      btn.textContent = starter.label;
      btn.addEventListener('click', () => {
        sfx.click();
        els.applySysProblem.value = starter.label;
        els.applySysStock.value = starter.stock;
        els.applySysError1.hidden = true;
        els.applySysStarters.querySelectorAll('.starter-chip').forEach((c) => c.classList.remove('is-picked'));
        btn.classList.add('is-picked');
      });
      els.applySysStarters.appendChild(btn);
    });

    renderApplySysStep();
    els.applySysModal.hidden = false;
    document.body.classList.add('modal-open');
    els.applySysProblem.focus();
  }

  function closeApplySysModal() {
    els.applySysModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function renderApplySysStep() {
    els.applySysStep1.hidden = applySysStep !== 1;
    els.applySysStep2.hidden = applySysStep !== 2;
    els.applySysStep3.hidden = applySysStep !== 3;

    const dots = Array.from(els.applySysStepDots.querySelectorAll('.step-dot'));
    dots.forEach((dot, idx) => {
      const n = idx + 1;
      dot.classList.toggle('is-current', n === applySysStep);
      dot.classList.toggle('is-done', n < applySysStep);
    });
  }

  function syncApplySysStairs() {
    els.applySysStairs.querySelectorAll('.stair-btn').forEach((btn) => {
      const isActive = btn.dataset.level === applySysLevel;
      const isWeak = isActive && applySysLevel === 'Amounts';
      btn.classList.toggle('is-selected', isActive && !isWeak);
      btn.classList.toggle('is-weak-selected', isWeak);
      btn.setAttribute('aria-pressed', String(isActive));
    });
    els.applySysLevelHint.textContent = LEVERAGE_LEVEL_HINTS[applySysLevel] || '';
    els.applySysLevelHint.classList.toggle('is-worthy', applySysLevel !== 'Amounts');
  }

  function saveUserSystem() {
    const problem = els.applySysProblem.value.trim();
    const stock = els.applySysStock.value.trim();
    const inflow = els.applySysInflow.value.trim();
    const outflow = els.applySysOutflow.value.trim();
    const bottleneck = els.applySysBottleneck.value.trim();
    const move = els.applySysMove.value.trim();

    if (!move) {
      els.applySysError3.hidden = false;
      sfx.wobble();
      return;
    }

    const nowIso = new Date().toISOString();
    const entry = {
      id: makeEntryId('sys'),
      mode: applySysMode,
      problem,
      stock,
      inflow,
      outflow,
      bottleneck,
      level: applySysLevel,
      move,
      createdAt: nowIso,
      updatedAt: nowIso
    };

    evictAndSlotWorkbench('savedSystems', entry);
    recordActivityToday();
    saveState();
    syncWorkbenchSave('savedSystems', entry);
    renderHeaderAndHero();
    renderSavedItems();

    sfx.celebrate();
    closeApplySysModal();
  }

  // =========================================================================
  // Teaser Modals: Second-Order, Systems Thinking & Inversion Coming Soon
  // =========================================================================

  function openSystemsTeaserModal(triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();

    const soDone = state.completedSecondOrderIds.length;
    els.sysProgressNote.textContent = `${soDone} / ${SO_SESSIONS.length} Second-Order Thinking stones done`;
    els.systemsModal.hidden = false;
    document.body.classList.add('modal-open');
    els.unlockSysEarlyBtn.focus();
  }

  function closeSystemsTeaserModal() {
    els.systemsModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  // =========================================================================
  // First Principles Part 2: One-Page Breakdown Workbench Modal
  // =========================================================================

  let applyFp2Mode = 'work';
  let applyFp2Step = 1;
  let applyFp2Tags = { 1: 'F', 2: 'H', 3: 'G' };

  function autoSizeClayTextarea(el) {
    if (!el || el.tagName !== 'TEXTAREA') return;
    el.style.height = 'auto';
    if (el.scrollHeight > 0) {
      el.style.height = `${el.scrollHeight}px`;
    }
  }

  function autoSizeClayTextareas(scope) {
    if (!scope) return;
    scope.querySelectorAll('textarea.clay-textarea').forEach(autoSizeClayTextarea);
  }

  function syncFp2BeliefTags() {
    if (!els.applyFp2BeliefRows) return;
    els.applyFp2BeliefRows.querySelectorAll('.fp2-belief-row').forEach((row) => {
      const r = Number(row.dataset.row);
      const selected = applyFp2Tags[r] || 'G';
      row.querySelectorAll('.frhg-pill').forEach((pill) => {
        const active = pill.dataset.tag === selected;
        pill.classList.toggle('is-selected', active);
        pill.setAttribute('aria-pressed', String(active));
      });
    });
  }

  function openApplyFp2Modal(mode, triggerEl, prefillRule = null) {
    applyFp2Mode = mode === 'personal' ? 'personal' : 'work';
    applyFp2Step = 1;
    applyFp2Tags = { 1: 'F', 2: 'H', 3: 'G' };
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();

    syncApplyRuleBanner(els.applyFp2RuleBanner, els.applyFp2RuleEyebrow, els.applyFp2RuleQuote, prefillRule);

    els.applyFp2ModeChip.textContent = applyFp2Mode === 'personal' ? 'Personal' : 'Work';
    els.applyFp2ModeChip.classList.toggle('is-personal', applyFp2Mode === 'personal');

    els.applyFp2Problem.value = '';
    els.applyFp2Goal.value = '';
    els.applyFp2B1.value = '';
    els.applyFp2B2.value = '';
    els.applyFp2B3.value = '';
    els.applyFp2StdCost.value = '';
    els.applyFp2MinCost.value = '';
    els.applyFp2Route.value = '';
    els.applyFp2StdRight.value = '';
    els.applyFp2Test.value = '';
    els.applyFp2Go.value = '';
    els.applyFp2Drop.value = '';

    els.applyFp2Error1.hidden = true;
    els.applyFp2Error2.hidden = true;
    els.applyFp2Error3.hidden = true;
    syncFp2BeliefTags();

    els.applyFp2Starters.innerHTML = '';
    APPLY_FP2_STARTERS[applyFp2Mode].forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'starter-chip';
      btn.textContent = s.label;
      btn.addEventListener('click', () => {
        sfx.click();
        els.applyFp2Problem.value = s.problem;
        els.applyFp2Goal.value = s.goal;
        els.applyFp2B1.value = s.b1;
        els.applyFp2B2.value = s.b2;
        els.applyFp2B3.value = s.b3;
        applyFp2Tags = { 1: s.t1, 2: s.t2, 3: s.t3 };
        syncFp2BeliefTags();
        els.applyFp2StdCost.value = s.stdCost;
        els.applyFp2MinCost.value = s.minCost;
        els.applyFp2Route.value = s.route;
        els.applyFp2StdRight.value = s.stdRight;
        els.applyFp2Test.value = s.test;
        els.applyFp2Go.value = s.goIf;
        els.applyFp2Drop.value = s.dropIf;
        els.applyFp2Error1.hidden = true;
        els.applyFp2Starters.querySelectorAll('.starter-chip').forEach((c) => c.classList.remove('is-picked'));
        btn.classList.add('is-picked');
        autoSizeClayTextareas(els.applyFp2Modal);
      });
      els.applyFp2Starters.appendChild(btn);
    });

    renderApplyFp2Step();
    els.applyFp2Modal.hidden = false;
    document.body.classList.add('modal-open');
    window.requestAnimationFrame(() => autoSizeClayTextareas(els.applyFp2Modal));
    els.applyFp2Problem.focus();
  }

  function closeApplyFp2Modal() {
    els.applyFp2Modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function renderApplyFp2Step() {
    els.applyFp2Step1.hidden = applyFp2Step !== 1;
    els.applyFp2Step2.hidden = applyFp2Step !== 2;
    els.applyFp2Step3.hidden = applyFp2Step !== 3;
    const dots = Array.from(els.applyFp2StepDots.querySelectorAll('.step-dot'));
    dots.forEach((dot, idx) => {
      const n = idx + 1;
      dot.classList.toggle('is-current', n === applyFp2Step);
      dot.classList.toggle('is-done', n < applyFp2Step);
    });
    window.requestAnimationFrame(() => autoSizeClayTextareas(els.applyFp2Modal));
  }

  function saveUserBreakdown() {
    const problem = els.applyFp2Problem.value.trim();
    const goal = els.applyFp2Goal.value.trim();
    const beliefs = [
      { text: els.applyFp2B1.value.trim(), tag: applyFp2Tags[1] },
      { text: els.applyFp2B2.value.trim(), tag: applyFp2Tags[2] },
      { text: els.applyFp2B3.value.trim(), tag: applyFp2Tags[3] }
    ].filter((b) => b.text);
    const stdCost = els.applyFp2StdCost.value.trim();
    const minCost = els.applyFp2MinCost.value.trim();
    const move = els.applyFp2Route.value.trim();
    const stdRight = els.applyFp2StdRight.value.trim();
    const test = els.applyFp2Test.value.trim();
    const goIf = els.applyFp2Go.value.trim();
    const dropIf = els.applyFp2Drop.value.trim();

    if (!move || !test) {
      els.applyFp2Error3.hidden = false;
      sfx.wobble();
      return;
    }

    const nowIso = new Date().toISOString();
    const entry = {
      id: makeEntryId('bd'),
      mode: applyFp2Mode,
      date: getLocalDateKey(),
      problem,
      goal,
      beliefs,
      stdCost,
      minCost,
      move,
      stdRight,
      test,
      goIf,
      dropIf,
      createdAt: nowIso,
      updatedAt: nowIso
    };

    evictAndSlotWorkbench('savedBreakdowns', entry);
    recordActivityToday();
    saveState();
    syncWorkbenchSave('savedBreakdowns', entry);
    renderHeaderAndHero();
    renderSavedItems();

    sfx.celebrate();
    closeApplyFp2Modal();
  }

  function openFp2TeaserModal(triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();
    const fpDone = state.completedIds.length;
    els.fp2ProgressNote.textContent = `${fpDone} / ${FP_SESSIONS.length} Part 1 stones done`;
    els.fp2Modal.hidden = false;
    document.body.classList.add('modal-open');
    els.unlockFp2EarlyBtn.focus();
  }

  function closeFp2TeaserModal() {
    els.fp2Modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  // =========================================================================
  // Second-Order Part 2: Decision Pre-Mortem Brief Workbench Modal
  // =========================================================================

  let applySo2Mode = 'work';
  let applySo2Step = 1;
  let applySo2Door = 'Type 1 · One-Way Door';

  function syncApplySo2DoorPills() {
    if (!els.applySo2DoorPills) return;
    els.applySo2DoorPills.querySelectorAll('.gate-pill').forEach((btn) => {
      const active = btn.dataset.door === applySo2Door;
      btn.setAttribute('aria-pressed', String(active));
    });
    if (els.applySo2DoorHint) {
      els.applySo2DoorHint.textContent = SO2_DOOR_HINTS[applySo2Door] || '';
      els.applySo2DoorHint.classList.toggle('is-worthy', applySo2Door.startsWith('Type 1'));
    }
  }

  function openApplySo2Modal(mode, triggerEl, prefillRule = null) {
    applySo2Mode = mode === 'personal' ? 'personal' : 'work';
    applySo2Step = 1;
    applySo2Door = 'Type 1 · One-Way Door';
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();

    syncApplyRuleBanner(els.applySo2RuleBanner, els.applySo2RuleEyebrow, els.applySo2RuleQuote, prefillRule);

    els.applySo2ModeChip.textContent = applySo2Mode === 'personal' ? 'Personal' : 'Work';
    els.applySo2ModeChip.classList.toggle('is-personal', applySo2Mode === 'personal');

    els.applySo2Decision.value = '';
    els.applySo2Reaction.value = '';
    els.applySo2Gaming.value = '';
    els.applySo2Guardrail.value = '';
    els.applySo2Premortem.value = '';
    els.applySo2Move.value = '';
    els.applySo2Tripwire.value = '';
    els.applySo2Error1.hidden = true;
    els.applySo2Error2.hidden = true;
    els.applySo2Error3.hidden = true;
    syncApplySo2DoorPills();

    els.applySo2Starters.innerHTML = '';
    APPLY_SO2_STARTERS[applySo2Mode].forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'starter-chip';
      btn.textContent = s.label;
      btn.addEventListener('click', () => {
        sfx.click();
        els.applySo2Decision.value = s.decision;
        applySo2Door = s.door;
        syncApplySo2DoorPills();
        els.applySo2Reaction.value = s.reaction;
        els.applySo2Gaming.value = s.gaming;
        els.applySo2Guardrail.value = s.guardrail;
        els.applySo2Premortem.value = s.premortem;
        els.applySo2Move.value = s.move;
        els.applySo2Tripwire.value = s.tripwire;
        els.applySo2Error1.hidden = true;
        els.applySo2Starters.querySelectorAll('.starter-chip').forEach((c) => c.classList.remove('is-picked'));
        btn.classList.add('is-picked');
      });
      els.applySo2Starters.appendChild(btn);
    });

    renderApplySo2Step();
    els.applySo2Modal.hidden = false;
    document.body.classList.add('modal-open');
    els.applySo2Decision.focus();
  }

  function closeApplySo2Modal() {
    els.applySo2Modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function renderApplySo2Step() {
    els.applySo2Step1.hidden = applySo2Step !== 1;
    els.applySo2Step2.hidden = applySo2Step !== 2;
    els.applySo2Step3.hidden = applySo2Step !== 3;
    const dots = Array.from(els.applySo2StepDots.querySelectorAll('.step-dot'));
    dots.forEach((dot, idx) => {
      const n = idx + 1;
      dot.classList.toggle('is-current', n === applySo2Step);
      dot.classList.toggle('is-done', n < applySo2Step);
    });
  }

  function saveUserSo2Map() {
    const decision = els.applySo2Decision.value.trim();
    const reaction = els.applySo2Reaction.value.trim();
    const gaming = els.applySo2Gaming.value.trim();
    const guardrail = els.applySo2Guardrail.value.trim();
    const premortem = els.applySo2Premortem.value.trim();
    const move = els.applySo2Move.value.trim();
    const tripwire = els.applySo2Tripwire.value.trim();

    if (!move || !tripwire) {
      els.applySo2Error3.hidden = false;
      sfx.wobble();
      return;
    }

    const nowIso = new Date().toISOString();
    const entry = {
      id: makeEntryId('so2'),
      mode: applySo2Mode,
      date: getLocalDateKey(),
      decision,
      door: applySo2Door,
      reaction,
      gaming,
      guardrail,
      premortem,
      move,
      tripwire,
      createdAt: nowIso,
      updatedAt: nowIso
    };

    evictAndSlotWorkbench('savedSo2Maps', entry);
    recordActivityToday();
    saveState();
    syncWorkbenchSave('savedSo2Maps', entry);
    renderHeaderAndHero();
    renderSavedItems();

    sfx.celebrate();
    closeApplySo2Modal();
  }

  // =========================================================================
  // Systems Thinking Part 2: System Architecture Blueprint Workbench Modal
  // =========================================================================

  let applySys2Mode = 'work';
  let applySys2Step = 1;
  let applySys2Archetype = 'Shifting the Burden';
  let applySys2Lever = 'Rules & Boundaries';

  function syncApplySys2ArchetypePills() {
    if (!els.applySys2ArchetypePills) return;
    els.applySys2ArchetypePills.querySelectorAll('.gate-pill').forEach((btn) => {
      const active = btn.dataset.archetype === applySys2Archetype;
      btn.setAttribute('aria-pressed', String(active));
    });
    if (els.applySys2ArchetypeHint) {
      els.applySys2ArchetypeHint.textContent = SYS2_ARCHETYPE_HINTS[applySys2Archetype] || '';
    }
  }

  function syncApplySys2Levers() {
    if (!els.applySys2Levers) return;
    els.applySys2Levers.querySelectorAll('.stair-btn').forEach((btn) => {
      const active = btn.dataset.lever === applySys2Lever;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function openApplySys2Modal(mode, triggerEl, prefillRule = null) {
    applySys2Mode = mode === 'personal' ? 'personal' : 'work';
    applySys2Step = 1;
    applySys2Archetype = 'Shifting the Burden';
    applySys2Lever = 'Rules & Boundaries';
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();

    syncApplyRuleBanner(els.applySys2RuleBanner, els.applySys2RuleEyebrow, els.applySys2RuleQuote, prefillRule);

    els.applySys2ModeChip.textContent = applySys2Mode === 'personal' ? 'Personal' : 'Work';
    els.applySys2ModeChip.classList.toggle('is-personal', applySys2Mode === 'personal');

    els.applySys2Problem.value = '';
    els.applySys2Keystone.value = '';
    els.applySys2Delay.value = '';
    els.applySys2Infoflow.value = '';
    els.applySys2Move.value = '';
    els.applySys2Slack.value = '';
    els.applySys2Error1.hidden = true;
    els.applySys2Error2.hidden = true;
    els.applySys2Error3.hidden = true;
    syncApplySys2ArchetypePills();
    syncApplySys2Levers();

    els.applySys2Starters.innerHTML = '';
    APPLY_SYS2_STARTERS[applySys2Mode].forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'starter-chip';
      btn.textContent = s.label;
      btn.addEventListener('click', () => {
        sfx.click();
        els.applySys2Problem.value = s.problem;
        applySys2Archetype = s.archetype;
        syncApplySys2ArchetypePills();
        els.applySys2Keystone.value = s.keystone;
        els.applySys2Delay.value = s.delay;
        els.applySys2Infoflow.value = s.infoflow;
        applySys2Lever = s.lever;
        syncApplySys2Levers();
        els.applySys2Move.value = s.move;
        els.applySys2Slack.value = s.slack;
        els.applySys2Error1.hidden = true;
        els.applySys2Starters.querySelectorAll('.starter-chip').forEach((c) => c.classList.remove('is-picked'));
        btn.classList.add('is-picked');
      });
      els.applySys2Starters.appendChild(btn);
    });

    renderApplySys2Step();
    els.applySys2Modal.hidden = false;
    document.body.classList.add('modal-open');
    els.applySys2Problem.focus();
  }

  function closeApplySys2Modal() {
    els.applySys2Modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function renderApplySys2Step() {
    els.applySys2Step1.hidden = applySys2Step !== 1;
    els.applySys2Step2.hidden = applySys2Step !== 2;
    els.applySys2Step3.hidden = applySys2Step !== 3;
    const dots = Array.from(els.applySys2StepDots.querySelectorAll('.step-dot'));
    dots.forEach((dot, idx) => {
      const n = idx + 1;
      dot.classList.toggle('is-current', n === applySys2Step);
      dot.classList.toggle('is-done', n < applySys2Step);
    });
  }

  function saveUserSys2Blueprint() {
    const problem = els.applySys2Problem.value.trim();
    const keystone = els.applySys2Keystone.value.trim();
    const delay = els.applySys2Delay.value.trim();
    const infoflow = els.applySys2Infoflow.value.trim();
    const move = els.applySys2Move.value.trim();
    const slack = els.applySys2Slack.value.trim();

    if (!move || !slack) {
      els.applySys2Error3.hidden = false;
      sfx.wobble();
      return;
    }

    const nowIso = new Date().toISOString();
    const entry = {
      id: makeEntryId('sys2'),
      mode: applySys2Mode,
      date: getLocalDateKey(),
      problem,
      archetype: applySys2Archetype,
      keystone,
      delay,
      infoflow,
      lever: applySys2Lever,
      move,
      slack,
      createdAt: nowIso,
      updatedAt: nowIso
    };

    evictAndSlotWorkbench('savedSys2Blueprints', entry);
    recordActivityToday();
    saveState();
    syncWorkbenchSave('savedSys2Blueprints', entry);
    renderHeaderAndHero();
    renderSavedItems();

    sfx.celebrate();
    closeApplySys2Modal();
  }

  // =========================================================================
  // Apply to Your Life: Game Theory Part 1 (Playbook) & Part 2 (Mechanism)
  // =========================================================================

  let applyGtMode = 'work';
  let applyGtStep = 1;
  let applyGtType = 'Zero-Sum Trap';

  function syncApplyGtTypePills() {
    els.applyGtTypePills.querySelectorAll('.gate-pill').forEach((btn) => {
      const active = btn.dataset.gameType === applyGtType;
      btn.setAttribute('aria-pressed', String(active));
    });
    els.applyGtTypeHint.textContent = GT_TYPE_HINTS[applyGtType] || '';
  }

  function renderApplyGtStep() {
    els.applyGtStep1.hidden = applyGtStep !== 1;
    els.applyGtStep2.hidden = applyGtStep !== 2;
    els.applyGtStep3.hidden = applyGtStep !== 3;
    els.applyGtStepDots.setAttribute('aria-label', `Step ${applyGtStep} of 3`);
    Array.from(els.applyGtStepDots.querySelectorAll('.step-dot')).forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx + 1 === applyGtStep);
      dot.classList.toggle('is-done', idx + 1 < applyGtStep);
    });
  }

  function openApplyGtModal(mode, triggerEl, prefillRule = null) {
    applyGtMode = mode === 'personal' ? 'personal' : 'work';
    applyGtStep = 1;
    applyGtType = 'Zero-Sum Trap';
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();

    syncApplyRuleBanner(els.applyGtRuleBanner, els.applyGtRuleEyebrow, els.applyGtRuleQuote, prefillRule);

    els.applyGtModeChip.textContent = applyGtMode === 'personal' ? 'Personal' : 'Work';
    els.applyGtModeChip.classList.toggle('is-personal', applyGtMode === 'personal');

    els.applyGtSituation.value = '';
    els.applyGtPlayer.value = '';
    els.applyGtTrap.value = '';
    els.applyGtMove.value = '';
    els.applyGtFirstStep.value = '';
    els.applyGtError1.hidden = true;
    els.applyGtError2.hidden = true;
    els.applyGtError3.hidden = true;

    syncApplyGtTypePills();

    els.applyGtStarters.innerHTML = '';
    APPLY_GT_STARTERS[applyGtMode].forEach((starter) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'starter-chip';
      btn.textContent = starter.label;
      btn.addEventListener('click', () => {
        sfx.click();
        els.applyGtSituation.value = starter.situation;
        applyGtType = starter.gameType;
        syncApplyGtTypePills();
        els.applyGtPlayer.value = starter.player;
        els.applyGtTrap.value = starter.trap;
        els.applyGtMove.value = starter.move;
        els.applyGtFirstStep.value = starter.firstStep;
        els.applyGtError1.hidden = true;
        els.applyGtStarters.querySelectorAll('.starter-chip').forEach((c) => c.classList.remove('is-picked'));
        btn.classList.add('is-picked');
      });
      els.applyGtStarters.appendChild(btn);
    });

    renderApplyGtStep();
    els.applyGtModal.hidden = false;
    document.body.classList.add('modal-open');
    els.applyGtSituation.focus();
  }

  function closeApplyGtModal() {
    els.applyGtModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function saveUserGtPlaybook() {
    const move = els.applyGtMove.value.trim();
    const firstStep = els.applyGtFirstStep.value.trim();
    if (!move || !firstStep) {
      els.applyGtError3.hidden = false;
      sfx.wobble();
      return;
    }
    const nowIso = new Date().toISOString();
    const entry = {
      id: `gt-${Date.now()}`,
      mode: applyGtMode,
      situation: els.applyGtSituation.value.trim(),
      gameType: applyGtType,
      player: els.applyGtPlayer.value.trim(),
      trap: els.applyGtTrap.value.trim(),
      move,
      firstStep,
      date: getLocalDateKey(),
      createdAt: nowIso,
      updatedAt: nowIso
    };
    evictAndSlotWorkbench('savedGtPlaybooks', entry);
    recordActivityToday();
    saveState();
    syncWorkbenchSave('savedGtPlaybooks', entry);
    sfx.celebrate();
    fireConfettiBurst();
    renderHeaderAndHero();
    renderSavedItems();
    closeApplyGtModal();
  }

  let applyGt2Mode = 'work';
  let applyGt2Step = 1;
  let applyGt2Mech = 'Costly Signal';

  function syncApplyGt2MechPills() {
    els.applyGt2MechPills.querySelectorAll('.gate-pill').forEach((btn) => {
      const active = btn.dataset.mech === applyGt2Mech;
      btn.setAttribute('aria-pressed', String(active));
    });
    els.applyGt2MechHint.textContent = GT2_MECH_HINTS[applyGt2Mech] || '';
  }

  function renderApplyGt2Step() {
    els.applyGt2Step1.hidden = applyGt2Step !== 1;
    els.applyGt2Step2.hidden = applyGt2Step !== 2;
    els.applyGt2Step3.hidden = applyGt2Step !== 3;
    els.applyGt2StepDots.setAttribute('aria-label', `Step ${applyGt2Step} of 3`);
    Array.from(els.applyGt2StepDots.querySelectorAll('.step-dot')).forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx + 1 === applyGt2Step);
      dot.classList.toggle('is-done', idx + 1 < applyGt2Step);
    });
  }

  function openApplyGt2Modal(mode, triggerEl, prefillRule = null) {
    applyGt2Mode = mode === 'personal' ? 'personal' : 'work';
    applyGt2Step = 1;
    applyGt2Mech = 'Costly Signal';
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();

    syncApplyRuleBanner(els.applyGt2RuleBanner, els.applyGt2RuleEyebrow, els.applyGt2RuleQuote, prefillRule);

    els.applyGt2ModeChip.textContent = applyGt2Mode === 'personal' ? 'Personal' : 'Work';
    els.applyGt2ModeChip.classList.toggle('is-personal', applyGt2Mode === 'personal');

    els.applyGt2Situation.value = '';
    els.applyGt2Trap.value = '';
    els.applyGt2Truth.value = '';
    els.applyGt2Mechanism.value = '';
    els.applyGt2Cap.value = '';
    els.applyGt2Error1.hidden = true;
    els.applyGt2Error2.hidden = true;
    els.applyGt2Error3.hidden = true;

    syncApplyGt2MechPills();

    els.applyGt2Starters.innerHTML = '';
    APPLY_GT2_STARTERS[applyGt2Mode].forEach((starter) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'starter-chip';
      btn.textContent = starter.label;
      btn.addEventListener('click', () => {
        sfx.click();
        els.applyGt2Situation.value = starter.situation;
        applyGt2Mech = starter.mech;
        syncApplyGt2MechPills();
        els.applyGt2Trap.value = starter.trap;
        els.applyGt2Truth.value = starter.truth;
        els.applyGt2Mechanism.value = starter.mechanism;
        els.applyGt2Cap.value = starter.cap;
        els.applyGt2Error1.hidden = true;
        els.applyGt2Starters.querySelectorAll('.starter-chip').forEach((c) => c.classList.remove('is-picked'));
        btn.classList.add('is-picked');
      });
      els.applyGt2Starters.appendChild(btn);
    });

    renderApplyGt2Step();
    els.applyGt2Modal.hidden = false;
    document.body.classList.add('modal-open');
    els.applyGt2Situation.focus();
  }

  function closeApplyGt2Modal() {
    els.applyGt2Modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function saveUserGt2Mechanism() {
    const move = els.applyGt2Mechanism.value.trim();
    const cap = els.applyGt2Cap.value.trim();
    if (!move || !cap) {
      els.applyGt2Error3.hidden = false;
      sfx.wobble();
      return;
    }
    const nowIso = new Date().toISOString();
    const entry = {
      id: `gt2-${Date.now()}`,
      mode: applyGt2Mode,
      situation: els.applyGt2Situation.value.trim(),
      mech: applyGt2Mech,
      trap: els.applyGt2Trap.value.trim(),
      truth: els.applyGt2Truth.value.trim(),
      move,
      cap,
      date: getLocalDateKey(),
      createdAt: nowIso,
      updatedAt: nowIso
    };
    evictAndSlotWorkbench('savedGt2Mechanisms', entry);
    recordActivityToday();
    saveState();
    syncWorkbenchSave('savedGt2Mechanisms', entry);
    sfx.celebrate();
    fireConfettiBurst();
    renderHeaderAndHero();
    renderSavedItems();
    closeApplyGt2Modal();
  }

  function openGtTeaserModal(triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();
    const sysDone = state.completedSystemsIds.length;
    els.gtProgressNote.textContent = `${sysDone} / ${SYS_SESSIONS.length} Systems Thinking stones done`;
    els.gtModal.hidden = false;
    document.body.classList.add('modal-open');
    els.unlockGtEarlyBtn.focus();
  }

  function closeGtTeaserModal() {
    els.gtModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function openGt2TeaserModal(triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();
    const gtDone = state.completedGameTheoryIds.length;
    els.gt2ProgressNote.textContent = `${gtDone} / ${GT_SESSIONS.length} Part 1 stones done`;
    els.gt2Modal.hidden = false;
    document.body.classList.add('modal-open');
    els.unlockGt2EarlyBtn.focus();
  }

  function closeGt2TeaserModal() {
    els.gt2Modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function openSo2TeaserModal(triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();
    const soDone = state.completedSecondOrderIds.length;
    els.so2ProgressNote.textContent = `${soDone} / ${SO_SESSIONS.length} Part 1 stones done`;
    els.so2Modal.hidden = false;
    document.body.classList.add('modal-open');
    els.unlockSo2EarlyBtn.focus();
  }

  function closeSo2TeaserModal() {
    els.so2Modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function openSys2TeaserModal(triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();
    const sysDone = state.completedSystemsIds.length;
    els.sys2ProgressNote.textContent = `${sysDone} / ${SYS_SESSIONS.length} Part 1 stones done`;
    els.sys2Modal.hidden = false;
    document.body.classList.add('modal-open');
    els.unlockSys2EarlyBtn.focus();
  }

  function closeSys2TeaserModal() {
    els.sys2Modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function openSecondOrderTeaserModal(triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();

    const fpDone = state.completedIds.length;
    els.soProgressNote.textContent = `${fpDone} / ${FP_SESSIONS.length} First Principles stones done`;
    els.secondOrderModal.hidden = false;
    document.body.classList.add('modal-open');
    els.unlockSoEarlyBtn.focus();
  }

  function closeSecondOrderTeaserModal() {
    els.secondOrderModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function openInversionModal(triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    sfx.click();

    const isGT2 = isGtPart2Active();
    const doneCount = isGT2 ? state.completedGt2Ids.length : state.completedGameTheoryIds.length;
    const total = isGT2 ? GT2_SESSIONS.length : GT_SESSIONS.length;
    const remaining = total - doneCount;

    if (remaining <= 0) {
      els.invStatusChip.textContent = 'Unlocked Preview';
      els.invProgressNote.textContent =
        'You completed all 5 Game Theory Mastery stones. Inversion sessions arrive in your next pack.';
      els.invCtaBtn.textContent = 'Back to Sunlit Studio';
    } else {
      els.invStatusChip.textContent = 'Up Next';
      els.invProgressNote.textContent = `Finish ${remaining} more Game Theory Mastery ${remaining === 1 ? 'stone' : 'stones'} to unlock Inversion.`;
      els.invCtaBtn.textContent = 'Continue Game Theory Mastery';
    }

    els.inversionModal.hidden = false;
    document.body.classList.add('modal-open');
    els.invCloseBtn.focus();
  }

  function closeInversionModal() {
    els.inversionModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  // =========================================================================
  // Event Wiring
  // =========================================================================

  function toggleTopicPopover(forceState) {
    const isOpen = typeof forceState === 'boolean' ? forceState : els.topicPopover.hidden;
    if (isOpen && els.authPopover && !els.authPopover.hidden) {
      toggleAuthPopover(false);
    }
    els.topicPopover.hidden = !isOpen;
    els.topicBtn.setAttribute('aria-expanded', String(isOpen));
  }

  els.topicBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleTopicPopover();
  });

  document.addEventListener('click', (e) => {
    if (!els.topicPopover.hidden && !els.topicPopover.contains(e.target) && !els.topicBtn.contains(e.target)) {
      toggleTopicPopover(false);
    }
  });

  els.topicFpRow.addEventListener('click', () => {
    toggleTopicPopover(false);
    switchTopic('first-principles');
  });

  els.topicSoRow.addEventListener('click', () => {
    toggleTopicPopover(false);
    if (isSecondOrderUnlocked()) {
      switchTopic('second-order');
    } else {
      openSecondOrderTeaserModal(els.topicBtn);
    }
  });

  els.topicSysRow.addEventListener('click', () => {
    toggleTopicPopover(false);
    if (isSystemsUnlocked()) {
      switchTopic('systems-thinking');
    } else {
      openSystemsTeaserModal(els.topicBtn);
    }
  });

  if (els.topicGtRow) {
    els.topicGtRow.addEventListener('click', () => {
      toggleTopicPopover(false);
      if (isGameTheoryUnlocked()) {
        switchTopic('game-theory');
      } else {
        openGtTeaserModal(els.topicBtn);
      }
    });
  }

  // Sound toggle buttons
  function handleToggleSound() {
    state.soundOn = !state.soundOn;
    saveState();
    syncSoundButtons();
    if (state.soundOn) sfx.pop();
  }
  els.globalSoundBtn.addEventListener('click', handleToggleSound);
  els.stageSoundBtn.addEventListener('click', handleToggleSound);

  // Start Today's Session button
  els.startTodayBtn.addEventListener('click', () => {
    const next = getNextUnfinishedSession();
    openSession(next.id, els.startTodayBtn);
  });

  // Winding Path Node & Card clicks
  els.pathNodes.addEventListener('click', (e) => {
    const target = e.target.closest('[data-session-id]');
    if (!target) return;
    openSession(target.dataset.sessionId, target);
  });

  // Module Part 1 / Part 2 segmented toggle (First Principles, Second-Order & Systems)
  if (els.fpPart1Tab) {
    els.fpPart1Tab.addEventListener('click', () => switchModulePart(1));
  }
  if (els.fpPart2Tab) {
    els.fpPart2Tab.addEventListener('click', () => switchModulePart(2));
  }

  // First Principles Part 2 Teaser Modal buttons
  if (els.fp2ModalCloseBtn) els.fp2ModalCloseBtn.addEventListener('click', closeFp2TeaserModal);
  if (els.fp2BackP1Btn) els.fp2BackP1Btn.addEventListener('click', closeFp2TeaserModal);
  if (els.fp2Modal) {
    els.fp2Modal.addEventListener('click', (e) => {
      if (e.target === els.fp2Modal) closeFp2TeaserModal();
    });
  }
  if (els.unlockFp2EarlyBtn) {
    els.unlockFp2EarlyBtn.addEventListener('click', () => {
      state.fp2UnlockedEarly = true;
      state.activeTopic = 'first-principles';
      state.activeFpPart = 2;
      resetFieldGuideUiState();
      saveState();
      closeFp2TeaserModal();
      if (els.heroArtFrame) {
        els.heroArtFrame.setAttribute('data-scene-mode', 'first-principles-part-2');
      }
      sfx.celebrate();
      renderAll();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  // Second-Order Part 2 Teaser Modal buttons
  if (els.so2ModalCloseBtn) els.so2ModalCloseBtn.addEventListener('click', closeSo2TeaserModal);
  if (els.so2BackP1Btn) els.so2BackP1Btn.addEventListener('click', closeSo2TeaserModal);
  if (els.so2Modal) {
    els.so2Modal.addEventListener('click', (e) => {
      if (e.target === els.so2Modal) closeSo2TeaserModal();
    });
  }
  if (els.unlockSo2EarlyBtn) {
    els.unlockSo2EarlyBtn.addEventListener('click', () => {
      state.so2UnlockedEarly = true;
      state.activeTopic = 'second-order';
      state.activeSoPart = 2;
      resetFieldGuideUiState();
      saveState();
      closeSo2TeaserModal();
      if (els.heroArtFrame) {
        els.heroArtFrame.setAttribute('data-scene-mode', 'second-order-part-2');
      }
      sfx.celebrate();
      renderAll();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  // Systems Thinking Part 2 Teaser Modal buttons
  if (els.sys2ModalCloseBtn) els.sys2ModalCloseBtn.addEventListener('click', closeSys2TeaserModal);
  if (els.sys2BackP1Btn) els.sys2BackP1Btn.addEventListener('click', closeSys2TeaserModal);
  if (els.sys2Modal) {
    els.sys2Modal.addEventListener('click', (e) => {
      if (e.target === els.sys2Modal) closeSys2TeaserModal();
    });
  }
  if (els.unlockSys2EarlyBtn) {
    els.unlockSys2EarlyBtn.addEventListener('click', () => {
      state.sys2UnlockedEarly = true;
      state.activeTopic = 'systems-thinking';
      state.activeSysPart = 2;
      resetFieldGuideUiState();
      saveState();
      closeSys2TeaserModal();
      if (els.heroArtFrame) {
        els.heroArtFrame.setAttribute('data-scene-mode', 'systems-thinking-part-2');
      }
      sfx.celebrate();
      renderAll();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  // Bottom Portal Stone click
  els.portalBtn.addEventListener('click', () => {
    if (state.activeTopic === 'first-principles' && !isFpPart2Active()) {
      if (isFp2Unlocked()) {
        switchModulePart(2, { playChime: true });
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else {
        openFp2TeaserModal(els.portalBtn);
      }
    } else if (state.activeTopic === 'first-principles' && isFpPart2Active()) {
      if (isSecondOrderUnlocked()) {
        switchTopic('second-order', { playChime: true });
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else {
        openSecondOrderTeaserModal(els.portalBtn);
      }
    } else if (state.activeTopic === 'second-order' && !isSoPart2Active()) {
      if (isSo2Unlocked()) {
        switchModulePart(2, { playChime: true });
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else {
        openSo2TeaserModal(els.portalBtn);
      }
    } else if (state.activeTopic === 'second-order' && isSoPart2Active()) {
      if (isSystemsUnlocked()) {
        switchTopic('systems-thinking', { playChime: true });
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else {
        openSystemsTeaserModal(els.portalBtn);
      }
    } else if (state.activeTopic === 'systems-thinking' && !isSysPart2Active()) {
      if (isSys2Unlocked()) {
        switchModulePart(2, { playChime: true });
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else {
        openSys2TeaserModal(els.portalBtn);
      }
    } else if (state.activeTopic === 'systems-thinking' && isSysPart2Active()) {
      if (isGameTheoryUnlocked()) {
        switchTopic('game-theory', { playChime: true });
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else {
        openGtTeaserModal(els.portalBtn);
      }
    } else if (state.activeTopic === 'game-theory' && !isGtPart2Active()) {
      if (isGt2Unlocked()) {
        switchModulePart(2, { playChime: true });
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else {
        openGt2TeaserModal(els.portalBtn);
      }
    } else {
      openInversionModal(els.portalBtn);
    }
  });

  // Game Theory Teaser Modal buttons (Part 1 & Part 2)
  if (els.gtModalCloseBtn) els.gtModalCloseBtn.addEventListener('click', closeGtTeaserModal);
  if (els.gtBackSysBtn) els.gtBackSysBtn.addEventListener('click', closeGtTeaserModal);
  if (els.gtModal) {
    els.gtModal.addEventListener('click', (e) => {
      if (e.target === els.gtModal) closeGtTeaserModal();
    });
  }
  if (els.unlockGtEarlyBtn) {
    els.unlockGtEarlyBtn.addEventListener('click', () => {
      state.gameTheoryUnlockedEarly = true;
      state.activeTopic = 'game-theory';
      state.activeGtPart = 1;
      resetFieldGuideUiState();
      saveState();
      closeGtTeaserModal();
      if (els.heroArtFrame) {
        els.heroArtFrame.setAttribute('data-scene-mode', getHeroSceneMode());
      }
      sfx.celebrate();
      renderAll();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  if (els.gt2ModalCloseBtn) els.gt2ModalCloseBtn.addEventListener('click', closeGt2TeaserModal);
  if (els.gt2BackP1Btn) els.gt2BackP1Btn.addEventListener('click', closeGt2TeaserModal);
  if (els.gt2Modal) {
    els.gt2Modal.addEventListener('click', (e) => {
      if (e.target === els.gt2Modal) closeGt2TeaserModal();
    });
  }
  if (els.unlockGt2EarlyBtn) {
    els.unlockGt2EarlyBtn.addEventListener('click', () => {
      state.gt2UnlockedEarly = true;
      state.activeTopic = 'game-theory';
      state.activeGtPart = 2;
      resetFieldGuideUiState();
      saveState();
      closeGt2TeaserModal();
      if (els.heroArtFrame) {
        els.heroArtFrame.setAttribute('data-scene-mode', getHeroSceneMode());
      }
      sfx.celebrate();
      renderAll();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  // Systems Thinking Teaser Modal buttons
  els.sysModalCloseBtn.addEventListener('click', closeSystemsTeaserModal);
  els.sysBackSoBtn.addEventListener('click', closeSystemsTeaserModal);
  els.systemsModal.addEventListener('click', (e) => {
    if (e.target === els.systemsModal) closeSystemsTeaserModal();
  });
  els.unlockSysEarlyBtn.addEventListener('click', () => {
    state.systemsUnlockedEarly = true;
    state.activeTopic = 'systems-thinking';
    resetFieldGuideUiState();
    saveState();
    closeSystemsTeaserModal();
    if (els.heroArtFrame) {
      els.heroArtFrame.setAttribute('data-scene-mode', getHeroSceneMode());
    }
    sfx.celebrate();
    renderAll();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  // Second-Order Teaser Modal buttons
  els.soModalCloseBtn.addEventListener('click', closeSecondOrderTeaserModal);
  els.soBackFpBtn.addEventListener('click', closeSecondOrderTeaserModal);
  els.secondOrderModal.addEventListener('click', (e) => {
    if (e.target === els.secondOrderModal) closeSecondOrderTeaserModal();
  });
  els.unlockSoEarlyBtn.addEventListener('click', () => {
    state.secondOrderUnlockedEarly = true;
    state.activeTopic = 'second-order';
    resetFieldGuideUiState();
    saveState();
    closeSecondOrderTeaserModal();
    if (els.heroArtFrame) {
      els.heroArtFrame.setAttribute('data-scene-mode', getHeroSceneMode());
    }
    sfx.celebrate();
    renderAll();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  // Inversion Modal buttons
  els.invCloseBtn.addEventListener('click', closeInversionModal);
  els.invCtaBtn.addEventListener('click', () => {
    closeInversionModal();
    if (getCompletedList().length < getActiveSessions().length) {
      openSession(getNextUnfinishedSession().id, els.startTodayBtn);
    }
  });
  els.inversionModal.addEventListener('click', (e) => {
    if (e.target === els.inversionModal) closeInversionModal();
  });

  // Session Stage controls
  els.sessionCloseBtn.addEventListener('click', closeSessionModal);
  els.sessionModal.addEventListener('click', (e) => {
    if (e.target === els.sessionModal) closeSessionModal();
  });
  els.btnPeelHabit.addEventListener('click', () => handleBlockDecision('habit'));
  els.btnKeepFact.addEventListener('click', () => handleBlockDecision('fact'));
  els.btnFpAskWhy.addEventListener('click', () => {
    if (!activeSession || !activeSession.whys) return;
    if (fpWhyStep < activeSession.whys.length) {
      fpWhyStep += 1;
      sfx.ripple(fpWhyStep - 1);
      renderFpWhys(activeSession.whys);
    }
  });
  if (els.btnFpTherefore) {
    els.btnFpTherefore.addEventListener('click', () => {
      if (!activeSession || !activeSession.whys) return;
      fpThereforeActive = !fpThereforeActive;
      sfx.lock();
      renderFpWhys(activeSession.whys);
    });
  }
  if (els.fp2ChainSlider) {
    els.fp2ChainSlider.addEventListener('input', () => {
      updateFp2ChainSlider(els.fp2ChainSlider.value);
    });
  }
  if (els.so2CompoundSlider) {
    els.so2CompoundSlider.addEventListener('input', () => {
      updateSo2CompoundSlider(els.so2CompoundSlider.value);
    });
  }
  if (els.btnSys2AddSync) {
    els.btnSys2AddSync.addEventListener('click', () => {
      if (sys2CommonsRuleOn) {
        sys2CommonsBlockedCount += 1;
        sfx.lock();
      } else if (sys2CommonsSyncs >= 6) {
        sys2CommonsSyncs = 0;
        sfx.click();
      } else {
        sys2CommonsSyncs += 1;
        sfx.wobble();
      }
      renderSys2CommonsMeter();
    });
  }
  if (els.btnSys2CommonsRule) {
    els.btnSys2CommonsRule.addEventListener('click', () => {
      sys2CommonsRuleOn = !sys2CommonsRuleOn;
      if (!sys2CommonsRuleOn) sys2CommonsBlockedCount = 0;
      if (sys2CommonsRuleOn) sfx.lock();
      else sfx.click();
      renderSys2CommonsMeter();
    });
  }

  // Second-Order Part 2 Decision Pre-Mortem Brief Modal controls
  if (els.applySo2CloseBtn) els.applySo2CloseBtn.addEventListener('click', closeApplySo2Modal);
  if (els.applySo2Modal) {
    els.applySo2Modal.addEventListener('click', (e) => {
      if (e.target === els.applySo2Modal) closeApplySo2Modal();
    });
  }
  if (els.applySo2DoorPills) {
    els.applySo2DoorPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.gate-pill');
      if (!btn) return;
      applySo2Door = btn.dataset.door;
      sfx.click();
      syncApplySo2DoorPills();
    });
  }
  if (els.applySo2Next1) {
    els.applySo2Next1.addEventListener('click', () => {
      if (!els.applySo2Decision.value.trim()) {
        els.applySo2Error1.hidden = false;
        sfx.wobble();
        return;
      }
      els.applySo2Error1.hidden = true;
      sfx.click();
      applySo2Step = 2;
      renderApplySo2Step();
      els.applySo2Reaction.focus();
    });
  }
  if (els.applySo2Back2) {
    els.applySo2Back2.addEventListener('click', () => {
      sfx.click();
      applySo2Step = 1;
      renderApplySo2Step();
    });
  }
  if (els.applySo2Next2) {
    els.applySo2Next2.addEventListener('click', () => {
      if (!els.applySo2Reaction.value.trim() || !els.applySo2Guardrail.value.trim()) {
        els.applySo2Error2.hidden = false;
        sfx.wobble();
        return;
      }
      els.applySo2Error2.hidden = true;
      sfx.click();
      applySo2Step = 3;
      renderApplySo2Step();
      els.applySo2Premortem.focus();
    });
  }
  if (els.applySo2Back3) {
    els.applySo2Back3.addEventListener('click', () => {
      sfx.click();
      applySo2Step = 2;
      renderApplySo2Step();
    });
  }
  if (els.applySo2SaveBtn) {
    els.applySo2SaveBtn.addEventListener('click', saveUserSo2Map);
  }
  if (els.applySo2Decision) {
    els.applySo2Decision.addEventListener('input', () => {
      if (els.applySo2Decision.value.trim()) els.applySo2Error1.hidden = true;
    });
  }
  [els.applySo2Reaction, els.applySo2Guardrail].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      if (els.applySo2Reaction.value.trim() && els.applySo2Guardrail.value.trim()) {
        els.applySo2Error2.hidden = true;
      }
    });
  });
  [els.applySo2Move, els.applySo2Tripwire].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      if (els.applySo2Move.value.trim() && els.applySo2Tripwire.value.trim()) {
        els.applySo2Error3.hidden = true;
      }
    });
  });

  // Systems Thinking Part 2 Architecture Blueprint Modal controls
  if (els.applySys2CloseBtn) els.applySys2CloseBtn.addEventListener('click', closeApplySys2Modal);
  if (els.applySys2Modal) {
    els.applySys2Modal.addEventListener('click', (e) => {
      if (e.target === els.applySys2Modal) closeApplySys2Modal();
    });
  }
  if (els.applySys2ArchetypePills) {
    els.applySys2ArchetypePills.addEventListener('click', (e) => {
      const btn = e.target.closest('.gate-pill');
      if (!btn) return;
      applySys2Archetype = btn.dataset.archetype;
      sfx.click();
      syncApplySys2ArchetypePills();
    });
  }
  if (els.applySys2Next1) {
    els.applySys2Next1.addEventListener('click', () => {
      if (!els.applySys2Problem.value.trim()) {
        els.applySys2Error1.hidden = false;
        sfx.wobble();
        return;
      }
      els.applySys2Error1.hidden = true;
      sfx.click();
      applySys2Step = 2;
      renderApplySys2Step();
      els.applySys2Keystone.focus();
    });
  }
  if (els.applySys2Back2) {
    els.applySys2Back2.addEventListener('click', () => {
      sfx.click();
      applySys2Step = 1;
      renderApplySys2Step();
    });
  }
  if (els.applySys2Next2) {
    els.applySys2Next2.addEventListener('click', () => {
      if (!els.applySys2Keystone.value.trim() || !els.applySys2Infoflow.value.trim()) {
        els.applySys2Error2.hidden = false;
        sfx.wobble();
        return;
      }
      els.applySys2Error2.hidden = true;
      sfx.click();
      applySys2Step = 3;
      renderApplySys2Step();
      els.applySys2Move.focus();
    });
  }
  if (els.applySys2Back3) {
    els.applySys2Back3.addEventListener('click', () => {
      sfx.click();
      applySys2Step = 2;
      renderApplySys2Step();
    });
  }
  if (els.applySys2Levers) {
    els.applySys2Levers.addEventListener('click', (e) => {
      const btn = e.target.closest('.stair-btn');
      if (!btn) return;
      applySys2Lever = btn.dataset.lever;
      sfx.lock();
      syncApplySys2Levers();
    });
  }
  if (els.applySys2SaveBtn) {
    els.applySys2SaveBtn.addEventListener('click', saveUserSys2Blueprint);
  }
  if (els.applySys2Problem) {
    els.applySys2Problem.addEventListener('input', () => {
      if (els.applySys2Problem.value.trim()) els.applySys2Error1.hidden = true;
    });
  }
  [els.applySys2Keystone, els.applySys2Infoflow].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      if (els.applySys2Keystone.value.trim() && els.applySys2Infoflow.value.trim()) {
        els.applySys2Error2.hidden = true;
      }
    });
  });
  [els.applySys2Move, els.applySys2Slack].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      if (els.applySys2Move.value.trim() && els.applySys2Slack.value.trim()) {
        els.applySys2Error3.hidden = true;
      }
    });
  });

  // First Principles Part 2 One-Page Breakdown Modal controls
  if (els.applyFp2CloseBtn) els.applyFp2CloseBtn.addEventListener('click', closeApplyFp2Modal);
  if (els.applyFp2Modal) {
    els.applyFp2Modal.addEventListener('click', (e) => {
      if (e.target === els.applyFp2Modal) closeApplyFp2Modal();
    });
  }
  if (els.applyFp2Next1) {
    els.applyFp2Next1.addEventListener('click', () => {
      if (!els.applyFp2Problem.value.trim() || !els.applyFp2Goal.value.trim()) {
        els.applyFp2Error1.hidden = false;
        sfx.wobble();
        return;
      }
      els.applyFp2Error1.hidden = true;
      sfx.click();
      applyFp2Step = 2;
      renderApplyFp2Step();
      els.applyFp2B1.focus();
    });
  }
  if (els.applyFp2Back2) {
    els.applyFp2Back2.addEventListener('click', () => {
      sfx.click();
      applyFp2Step = 1;
      renderApplyFp2Step();
    });
  }
  if (els.applyFp2Next2) {
    els.applyFp2Next2.addEventListener('click', () => {
      const filled = [els.applyFp2B1.value.trim(), els.applyFp2B2.value.trim(), els.applyFp2B3.value.trim()].filter(Boolean).length;
      if (filled < 2) {
        els.applyFp2Error2.hidden = false;
        sfx.wobble();
        return;
      }
      els.applyFp2Error2.hidden = true;
      sfx.click();
      applyFp2Step = 3;
      renderApplyFp2Step();
      els.applyFp2Route.focus();
    });
  }
  if (els.applyFp2Back3) {
    els.applyFp2Back3.addEventListener('click', () => {
      sfx.click();
      applyFp2Step = 2;
      renderApplyFp2Step();
    });
  }
  if (els.applyFp2BeliefRows) {
    els.applyFp2BeliefRows.addEventListener('click', (e) => {
      const pill = e.target.closest('.frhg-pill');
      if (!pill) return;
      const row = pill.closest('.fp2-belief-row');
      if (!row) return;
      applyFp2Tags[Number(row.dataset.row)] = pill.dataset.tag;
      sfx.click();
      syncFp2BeliefTags();
    });
  }
  if (els.applyFp2Modal) {
    els.applyFp2Modal.addEventListener('input', (e) => {
      if (e.target && e.target.classList && e.target.classList.contains('clay-textarea')) {
        autoSizeClayTextarea(e.target);
      }
    });
    window.addEventListener('resize', () => {
      if (!els.applyFp2Modal.hidden) {
        autoSizeClayTextareas(els.applyFp2Modal);
      }
    });
  }
  if (els.applyFp2SaveBtn) {
    els.applyFp2SaveBtn.addEventListener('click', saveUserBreakdown);
  }
  els.btnReadBottomRow.addEventListener('click', handleBottomRowLensClick);
  els.btnZoomLeverage.addEventListener('click', handleZoomLeverageClick);
  if (els.btnGtShiftGame) els.btnGtShiftGame.addEventListener('click', handleGtShiftClick);
  if (els.gt2AuctionSlider) {
    els.gt2AuctionSlider.addEventListener('input', () => {
      updateGt2AuctionSlider(els.gt2AuctionSlider.value);
    });
  }

  // Game Theory Part 1 Playbook Modal controls
  if (els.applyGtCloseBtn) els.applyGtCloseBtn.addEventListener('click', closeApplyGtModal);
  if (els.applyGtModal) {
    els.applyGtModal.addEventListener('click', (e) => {
      if (e.target === els.applyGtModal) closeApplyGtModal();
    });
  }
  if (els.applyGtTypePills) {
    els.applyGtTypePills.addEventListener('click', (e) => {
      const btn = e.target.closest('.gate-pill');
      if (!btn) return;
      applyGtType = btn.dataset.gameType;
      sfx.click();
      syncApplyGtTypePills();
    });
  }
  if (els.applyGtNext1) {
    els.applyGtNext1.addEventListener('click', () => {
      if (!els.applyGtSituation.value.trim()) {
        els.applyGtError1.hidden = false;
        sfx.wobble();
        return;
      }
      els.applyGtError1.hidden = true;
      sfx.click();
      applyGtStep = 2;
      renderApplyGtStep();
      els.applyGtPlayer.focus();
    });
  }
  if (els.applyGtBack2) {
    els.applyGtBack2.addEventListener('click', () => {
      sfx.click();
      applyGtStep = 1;
      renderApplyGtStep();
    });
  }
  if (els.applyGtNext2) {
    els.applyGtNext2.addEventListener('click', () => {
      if (!els.applyGtPlayer.value.trim() || !els.applyGtTrap.value.trim()) {
        els.applyGtError2.hidden = false;
        sfx.wobble();
        return;
      }
      els.applyGtError2.hidden = true;
      sfx.click();
      applyGtStep = 3;
      renderApplyGtStep();
      els.applyGtMove.focus();
    });
  }
  if (els.applyGtBack3) {
    els.applyGtBack3.addEventListener('click', () => {
      sfx.click();
      applyGtStep = 2;
      renderApplyGtStep();
    });
  }
  if (els.applyGtSaveBtn) els.applyGtSaveBtn.addEventListener('click', saveUserGtPlaybook);
  if (els.applyGtSituation) {
    els.applyGtSituation.addEventListener('input', () => {
      if (els.applyGtSituation.value.trim()) els.applyGtError1.hidden = true;
    });
  }
  [els.applyGtPlayer, els.applyGtTrap].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      if (els.applyGtPlayer.value.trim() && els.applyGtTrap.value.trim()) {
        els.applyGtError2.hidden = true;
      }
    });
  });
  [els.applyGtMove, els.applyGtFirstStep].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      if (els.applyGtMove.value.trim() && els.applyGtFirstStep.value.trim()) {
        els.applyGtError3.hidden = true;
      }
    });
  });

  // Game Theory Part 2 Mechanism Designer Modal controls
  if (els.applyGt2CloseBtn) els.applyGt2CloseBtn.addEventListener('click', closeApplyGt2Modal);
  if (els.applyGt2Modal) {
    els.applyGt2Modal.addEventListener('click', (e) => {
      if (e.target === els.applyGt2Modal) closeApplyGt2Modal();
    });
  }
  if (els.applyGt2MechPills) {
    els.applyGt2MechPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.gate-pill');
      if (!btn) return;
      applyGt2Mech = btn.dataset.mech;
      sfx.click();
      syncApplyGt2MechPills();
    });
  }
  if (els.applyGt2Next1) {
    els.applyGt2Next1.addEventListener('click', () => {
      if (!els.applyGt2Situation.value.trim()) {
        els.applyGt2Error1.hidden = false;
        sfx.wobble();
        return;
      }
      els.applyGt2Error1.hidden = true;
      sfx.click();
      applyGt2Step = 2;
      renderApplyGt2Step();
      els.applyGt2Trap.focus();
    });
  }
  if (els.applyGt2Back2) {
    els.applyGt2Back2.addEventListener('click', () => {
      sfx.click();
      applyGt2Step = 1;
      renderApplyGt2Step();
    });
  }
  if (els.applyGt2Next2) {
    els.applyGt2Next2.addEventListener('click', () => {
      if (!els.applyGt2Trap.value.trim() || !els.applyGt2Truth.value.trim()) {
        els.applyGt2Error2.hidden = false;
        sfx.wobble();
        return;
      }
      els.applyGt2Error2.hidden = true;
      sfx.click();
      applyGt2Step = 3;
      renderApplyGt2Step();
      els.applyGt2Mechanism.focus();
    });
  }
  if (els.applyGt2Back3) {
    els.applyGt2Back3.addEventListener('click', () => {
      sfx.click();
      applyGt2Step = 2;
      renderApplyGt2Step();
    });
  }
  if (els.applyGt2SaveBtn) els.applyGt2SaveBtn.addEventListener('click', saveUserGt2Mechanism);
  if (els.applyGt2Situation) {
    els.applyGt2Situation.addEventListener('input', () => {
      if (els.applyGt2Situation.value.trim()) els.applyGt2Error1.hidden = true;
    });
  }
  [els.applyGt2Trap, els.applyGt2Truth].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      if (els.applyGt2Trap.value.trim() && els.applyGt2Truth.value.trim()) {
        els.applyGt2Error2.hidden = true;
      }
    });
  });
  [els.applyGt2Mechanism, els.applyGt2Cap].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      if (els.applyGt2Mechanism.value.trim() && els.applyGt2Cap.value.trim()) {
        els.applyGt2Error3.hidden = true;
      }
    });
  });
  els.copyShareBtn.addEventListener('click', copyShareTakeaway);
  els.savePngBtn.addEventListener('click', downloadSharePng);
  els.nextSessionBtn.addEventListener('click', () => {
    const nextId = els.nextSessionBtn.dataset.nextId;
    if (nextId) {
      openSession(nextId, els.startTodayBtn);
    } else {
      closeSessionModal();
    }
  });

  // Apply quick-start buttons
  document.querySelectorAll('[data-apply-mode]').forEach((btn) => {
    btn.addEventListener('click', () => openApplyModal(btn.dataset.applyMode, btn));
  });

  // First Principles Apply Modal
  els.applyCloseBtn.addEventListener('click', closeApplyModal);
  els.applyModal.addEventListener('click', (e) => {
    if (e.target === els.applyModal) closeApplyModal();
  });
  els.applyFpGates.addEventListener('click', (e) => {
    const btn = e.target.closest('.gate-pill');
    if (!btn) return;
    const gate = btn.dataset.gate;
    if (applyFpGates.has(gate)) {
      applyFpGates.delete(gate);
      btn.setAttribute('aria-pressed', 'false');
      sfx.click();
    } else {
      applyFpGates.add(gate);
      btn.setAttribute('aria-pressed', 'true');
      sfx.lock();
    }
    updateApplyFpGateHint();
  });
  els.applyNext1.addEventListener('click', () => {
    if (!els.applyProblemInput.value.trim()) {
      els.applyError1.hidden = false;
      sfx.wobble();
      return;
    }
    els.applyError1.hidden = true;
    sfx.pop();
    applyStep = 2;
    renderApplyStep();
    els.applyHabit1.focus();
  });
  els.applyBack2.addEventListener('click', () => {
    sfx.click();
    applyStep = 1;
    renderApplyStep();
  });
  els.applyHabit1.addEventListener('input', () => {
    const v = els.applyHabit1.value.trim();
    els.miniBlock1.textContent = v || 'Rule 1 ready to peel';
    els.miniBlock1.classList.toggle('is-filled', Boolean(v));
    if (v) els.applyError2.hidden = true;
  });
  els.applyHabit2.addEventListener('input', () => {
    const v = els.applyHabit2.value.trim();
    els.miniBlock2.textContent = v || 'Rule 2 ready to peel';
    els.miniBlock2.classList.toggle('is-filled', Boolean(v));
    if (v) els.applyError2.hidden = true;
  });
  els.applyNext2.addEventListener('click', () => {
    if (!els.applyHabit1.value.trim() && !els.applyHabit2.value.trim()) {
      els.applyError2.hidden = false;
      sfx.wobble();
      return;
    }
    els.applyError2.hidden = true;
    sfx.pop();
    applyStep = 3;
    renderApplyStep();
    els.applyFactInput.focus();
  });
  els.applyBack3.addEventListener('click', () => {
    sfx.click();
    applyStep = 2;
    renderApplyStep();
  });
  els.applySaveBtn.addEventListener('click', saveUserPeel);

  // Second-Order Apply Modal
  els.applySoCloseBtn.addEventListener('click', closeApplySoModal);
  els.applySoModal.addEventListener('click', (e) => {
    if (e.target === els.applySoModal) closeApplySoModal();
  });
  els.applySoGates.addEventListener('click', (e) => {
    const btn = e.target.closest('.gate-pill');
    if (!btn) return;
    const gate = btn.dataset.gate;
    if (applySoGates.has(gate)) {
      applySoGates.delete(gate);
      btn.setAttribute('aria-pressed', 'false');
      sfx.click();
    } else {
      applySoGates.add(gate);
      btn.setAttribute('aria-pressed', 'true');
      sfx.lock();
    }
    updateApplySoGateHint();
  });
  els.applySoNext1.addEventListener('click', () => {
    if (!els.applySoDecision.value.trim()) {
      els.applySoError1.hidden = false;
      sfx.wobble();
      return;
    }
    els.applySoError1.hidden = true;
    sfx.pop();
    applySoStep = 2;
    renderApplySoStep();
    els.applySoRow1.focus();
  });
  els.applySoBack2.addEventListener('click', () => {
    sfx.click();
    applySoStep = 1;
    renderApplySoStep();
  });
  els.applySoModal.querySelectorAll('.valence-toggle').forEach((group) => {
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('.val-btn');
      if (!btn) return;
      const rowNum = Number(group.dataset.row);
      applySoValences[rowNum] = btn.dataset.val;
      group.querySelectorAll('.val-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-pressed', String(active));
      });
      sfx.click();
      if (rowNum === 3) updateApplySoBottomPreview();
    });
  });
  els.applySoRow3.addEventListener('input', () => {
    updateApplySoBottomPreview();
    if (els.applySoRow3.value.trim()) els.applySoError2.hidden = true;
  });
  els.applySoRow1.addEventListener('input', () => {
    if (els.applySoRow1.value.trim()) els.applySoError2.hidden = true;
  });
  els.applySoNext2.addEventListener('click', () => {
    if (!els.applySoRow1.value.trim() || !els.applySoRow3.value.trim()) {
      els.applySoError2.hidden = false;
      sfx.wobble();
      return;
    }
    els.applySoError2.hidden = true;
    sfx.pop();
    applySoStep = 3;
    renderApplySoStep();
    els.applySo10m.focus();
  });
  els.applySoBack3.addEventListener('click', () => {
    sfx.click();
    applySoStep = 2;
    renderApplySoStep();
  });
  els.applySoSaveBtn.addEventListener('click', saveUserChain);

  // Systems Thinking Apply Modal
  els.applySysCloseBtn.addEventListener('click', closeApplySysModal);
  els.applySysModal.addEventListener('click', (e) => {
    if (e.target === els.applySysModal) closeApplySysModal();
  });
  els.applySysNext1.addEventListener('click', () => {
    if (!els.applySysProblem.value.trim() || !els.applySysStock.value.trim()) {
      els.applySysError1.hidden = false;
      sfx.wobble();
      return;
    }
    els.applySysError1.hidden = true;
    sfx.pop();
    applySysStep = 2;
    renderApplySysStep();
    els.applySysInflow.focus();
  });
  els.applySysBack2.addEventListener('click', () => {
    sfx.click();
    applySysStep = 1;
    renderApplySysStep();
  });
  els.applySysNext2.addEventListener('click', () => {
    if (!els.applySysOutflow.value.trim() || !els.applySysBottleneck.value.trim()) {
      els.applySysError2.hidden = false;
      sfx.wobble();
      return;
    }
    els.applySysError2.hidden = true;
    sfx.pop();
    applySysStep = 3;
    renderApplySysStep();
    els.applySysMove.focus();
  });
  els.applySysBack3.addEventListener('click', () => {
    sfx.click();
    applySysStep = 2;
    renderApplySysStep();
  });
  els.applySysStairs.addEventListener('click', (e) => {
    const btn = e.target.closest('.stair-btn');
    if (!btn) return;
    applySysLevel = btn.dataset.level;
    if (applySysLevel === 'Amounts') sfx.wobble();
    else sfx.lock();
    syncApplySysStairs();
  });
  els.applySysSaveBtn.addEventListener('click', saveUserSystem);

  // Interactive Pocket Field Guide controls (Spotlight, Filters, Search, Flip All, Show More)
  if (els.spotlightShuffleBtn) {
    els.spotlightShuffleBtn.addEventListener('click', shuffleSpotlightRule);
  }
  if (els.spotlightRevealBtn) {
    els.spotlightRevealBtn.addEventListener('click', () => {
      sfx.lock();
      guideSpotlightRevealed = true;
      renderGuideSpotlight(getActiveGuideBundle());
    });
  }
  if (els.spotlightSaveBtn) {
    els.spotlightSaveBtn.addEventListener('click', () => {
      const bundle = getActiveGuideBundle();
      const item = getSpotlightRule(bundle);
      toggleRuleSaved(makeRuleKey(bundle.topic, item.num));
    });
  }
  if (els.spotlightUsedBtn) {
    els.spotlightUsedBtn.addEventListener('click', () => {
      const bundle = getActiveGuideBundle();
      const item = getSpotlightRule(bundle);
      toggleRuleUsed(makeRuleKey(bundle.topic, item.num));
    });
  }
  if (els.spotlightApplyBtn) {
    els.spotlightApplyBtn.addEventListener('click', () => {
      const bundle = getActiveGuideBundle();
      const item = getSpotlightRule(bundle);
      openApplyModal('work', els.spotlightApplyBtn, item);
    });
  }
  if (els.spotlightShareBtn) {
    els.spotlightShareBtn.addEventListener('click', () => {
      const bundle = getActiveGuideBundle();
      const item = getSpotlightRule(bundle);
      shareRuleCard(item, bundle, els.spotlightShareBtn, els.spotlightShareLabel);
    });
  }

  els.guideFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-guide-filter]');
    if (!btn) return;
    sfx.click();
    activeGuideFilter = btn.dataset.guideFilter;
    renderFieldGuide();
  });

  if (els.guideSearchInput) {
    els.guideSearchInput.addEventListener('input', () => {
      guideSearchQuery = els.guideSearchInput.value;
      if (els.guideSearchClear) {
        els.guideSearchClear.hidden = guideSearchQuery.length === 0;
      }
      renderFieldGuide();
    });
  }

  if (els.guideSearchClear) {
    els.guideSearchClear.addEventListener('click', () => {
      sfx.click();
      guideSearchQuery = '';
      els.guideSearchInput.value = '';
      els.guideSearchClear.hidden = true;
      renderFieldGuide();
      els.guideSearchInput.focus();
    });
  }

  if (els.guideFlipAllBtn) {
    els.guideFlipAllBtn.addEventListener('click', () => {
      const bundle = getActiveGuideBundle();
      const cards = Array.from(els.guideGrid.querySelectorAll('.rule-card'));
      if (cards.length === 0) return;
      const allFlipped = cards.every((c) => c.classList.contains('is-flipped'));
      sfx.click();
      cards.forEach((c) => {
        const key = c.dataset.ruleKey;
        if (!key) return;
        if (allFlipped) flippedRuleKeys.delete(key);
        else flippedRuleKeys.add(key);
      });
      renderFieldGuide();
    });
  }

  if (els.guideMoreBtn) {
    els.guideMoreBtn.addEventListener('click', () => {
      sfx.click();
      guideExpanded = !guideExpanded;
      renderFieldGuide();
    });
  }

  if (els.guideEmptyAction) {
    els.guideEmptyAction.addEventListener('click', () => {
      sfx.click();
      activeGuideFilter = 'all';
      guideSearchQuery = '';
      if (els.guideSearchInput) els.guideSearchInput.value = '';
      if (els.guideSearchClear) els.guideSearchClear.hidden = true;
      renderFieldGuide();
    });
  }

  // =========================================================================
  // Optional Account & Cross-Device Sync UI (Zero-Friction, Strictly Opt-In)
  // =========================================================================

  let authBusy = false;
  let syncBridgeLoadPromise = null;
  let syncBridgeInitialized = false;
  const SYNC_SCRIPT_SRC = './assets/firebase-sync.js?v=22';

  function safeAvatarUrl(rawUrl) {
    if (typeof rawUrl !== 'string' || !rawUrl.trim()) return '';
    try {
      const u = new URL(rawUrl.trim());
      if (u.protocol !== 'https:') return '';
      const host = u.hostname.toLowerCase();
      if (
        host === 'googleusercontent.com' ||
        host.endsWith('.googleusercontent.com') ||
        host === 'ggpht.com' ||
        host.endsWith('.ggpht.com')
      ) {
        return u.toString();
      }
      return '';
    } catch {
      return '';
    }
  }

  function safeStandaloneUrl(rawUrl) {
    const fallback = window.location.href;
    if (typeof rawUrl !== 'string' || !rawUrl.trim()) return fallback;
    try {
      const u = new URL(rawUrl.trim(), window.location.origin);
      if (u.protocol === 'https:') return u.toString();
      if (
        u.protocol === 'http:' &&
        (u.hostname === 'localhost' || u.hostname === '127.0.0.1')
      ) {
        return u.toString();
      }
      return fallback;
    } catch {
      return fallback;
    }
  }

  function isLikelyEmbeddedView() {
    try {
      if (window.self !== window.top) return true;
      const ua = navigator && typeof navigator.userAgent === 'string' ? navigator.userAgent : '';
      return /FBAN|FBAV|Instagram|Line\/|MicroMessenger|; wv\)/i.test(ua);
    } catch {
      return true;
    }
  }

  function hasStoredAuthHint() {
    try {
      return window.localStorage.getItem(AUTH_HINT_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  }

  function resetLocalStateToDefaults(opts = {}) {
    cancelPendingProfileSync();
    const fresh = createDefaultState();
    for (const key of Object.keys(state)) {
      delete state[key];
    }
    Object.assign(state, fresh);
    if (opts.clearStorage !== false) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
        window.localStorage.removeItem(META_STORAGE_KEY);
        window.localStorage.removeItem(AUTH_HINT_STORAGE_KEY);
      } catch {
        // ignore storage errors
      }
    }
    if (els.storageWarningBanner) els.storageWarningBanner.hidden = true;
    if (els.syncNudgeBanner) els.syncNudgeBanner.hidden = true;
    renderAll();
  }

  function toggleAuthPopover(forceState) {
    if (!els.authPopover || !els.authSyncBtn) return;
    const isOpen = typeof forceState === 'boolean' ? forceState : els.authPopover.hidden;
    if (isOpen && els.topicPopover && !els.topicPopover.hidden) {
      toggleTopicPopover(false);
    }
    if (!isOpen && els.authDeleteConfirm) {
      els.authDeleteConfirm.hidden = true;
    }
    els.authPopover.hidden = !isOpen;
    els.authSyncBtn.setAttribute('aria-expanded', String(isOpen));
  }

  function showAuthError(message, showBrowserLink = false, standaloneUrl = '') {
    if (els.authPopoverError) {
      els.authPopoverError.textContent = message || '';
      els.authPopoverError.hidden = !message;
    }
    if (els.authBrowserLink) {
      if (standaloneUrl) {
        els.authBrowserLink.href = safeStandaloneUrl(standaloneUrl);
      }
      els.authBrowserLink.hidden = !showBrowserLink;
    }
  }

  function updateSyncStatusUi(status) {
    const signedIn = isUserSignedIn();
    if (!signedIn) return;
    const isOffline =
      status === 'offline' ||
      (typeof navigator !== 'undefined' && navigator.onLine === false);
    const effective = isOffline ? 'offline' : status || 'syncing';

    let statusCopy = 'Syncing...';
    let labelCopy = 'Syncing';
    let dotState = 'is-syncing';
    if (effective === 'synced') {
      statusCopy = 'Synced across devices';
      labelCopy = 'Synced';
      dotState = 'is-synced';
    } else if (effective === 'offline') {
      statusCopy = 'Offline — saved on this device';
      labelCopy = 'Offline';
      dotState = 'is-offline';
    } else if (effective === 'error') {
      statusCopy = 'Sync paused — saved on this device';
      labelCopy = 'Sync paused';
      dotState = 'is-error';
    }

    if (els.authSyncStatusText) {
      els.authSyncStatusText.textContent = statusCopy;
    }
    if (els.authSyncLabel) {
      els.authSyncLabel.textContent = labelCopy;
    }
    for (const dot of [els.authStatusDot, els.authPopoverStatusDot]) {
      if (!dot) continue;
      dot.classList.remove('is-synced', 'is-syncing', 'is-offline', 'is-error');
      dot.classList.add(dotState);
    }
  }

  function updateAuthUi(user) {
    const bridge = getSyncBridge();
    if (!els.authSyncWrap) return;

    // Keep Sign-in UI available even before lazy sync script is loaded (CRN-06)
    els.authSyncWrap.hidden = false;

    const embedded =
      bridge && typeof bridge.isEmbedded === 'function'
        ? bridge.isEmbedded()
        : isLikelyEmbeddedView();
    const standaloneUrl = safeStandaloneUrl(
      bridge && typeof bridge.getStandaloneUrl === 'function'
        ? bridge.getStandaloneUrl()
        : window.location.href
    );
    if (els.authBrowserLink && standaloneUrl) {
      els.authBrowserLink.href = standaloneUrl;
    }

    if (user) {
      els.authSyncBtn.classList.add('is-signed-in');
      els.authSyncBtn.setAttribute(
        'aria-label',
        `Signed in as ${user.email || user.displayName || 'your Google account'}.`
      );
      els.authSyncBtn.title = `Account (${user.email || user.displayName || 'Google'})`;
      if (els.authStatusDot) els.authStatusDot.hidden = false;

      const avatarSrc = safeAvatarUrl(user.photoURL);
      if (avatarSrc && els.authAvatar) {
        els.authAvatar.onerror = () => {
          els.authAvatar.hidden = true;
          els.authAvatar.removeAttribute('src');
          setSvgHidden(els.authUserIcon, false);
        };
        els.authAvatar.src = avatarSrc;
        els.authAvatar.alt = user.displayName || 'Account avatar';
        els.authAvatar.hidden = false;
        setSvgHidden(els.authUserIcon, true);
      } else {
        if (els.authAvatar) {
          els.authAvatar.hidden = true;
          els.authAvatar.removeAttribute('src');
        }
        setSvgHidden(els.authUserIcon, false);
      }

      if (els.authPopoverSignedOut) els.authPopoverSignedOut.hidden = true;
      if (els.authPopoverSignedIn) els.authPopoverSignedIn.hidden = false;
      if (els.authDeleteConfirm) els.authDeleteConfirm.hidden = true;
      if (els.authAccountName) {
        els.authAccountName.textContent = user.displayName || 'Google Account';
      }
      if (els.authAccountEmail) {
        els.authAccountEmail.textContent = user.email || '';
      }
      if (avatarSrc && els.authPopoverAvatar) {
        els.authPopoverAvatar.onerror = () => {
          els.authPopoverAvatar.hidden = true;
          els.authPopoverAvatar.removeAttribute('src');
        };
        els.authPopoverAvatar.src = avatarSrc;
        els.authPopoverAvatar.alt = user.displayName || 'Account avatar';
        els.authPopoverAvatar.hidden = false;
      } else if (els.authPopoverAvatar) {
        els.authPopoverAvatar.hidden = true;
        els.authPopoverAvatar.removeAttribute('src');
      }

      const currentStatus =
        bridge && typeof bridge.getSyncStatus === 'function'
          ? bridge.getSyncStatus()
          : 'syncing';
      updateSyncStatusUi(currentStatus === 'idle' ? 'syncing' : currentStatus);

      if (els.syncNudgeBanner) els.syncNudgeBanner.hidden = true;
      showAuthError('', false);
    } else {
      els.authSyncBtn.classList.remove('is-signed-in');
      els.authSyncBtn.setAttribute('aria-label', 'Sign in with Google to sync progress across devices');
      els.authSyncBtn.title = 'Sync progress across devices';
      if (els.authSyncLabel) els.authSyncLabel.textContent = 'Sign in';
      if (els.authStatusDot) els.authStatusDot.hidden = true;
      if (els.authAvatar) {
        els.authAvatar.hidden = true;
        els.authAvatar.removeAttribute('src');
      }
      if (els.authPopoverAvatar) {
        els.authPopoverAvatar.hidden = true;
        els.authPopoverAvatar.removeAttribute('src');
      }
      setSvgHidden(els.authUserIcon, false);

      if (els.authPopoverSignedOut) els.authPopoverSignedOut.hidden = false;
      if (els.authPopoverSignedIn) els.authPopoverSignedIn.hidden = true;
      if (els.authDeleteConfirm) els.authDeleteConfirm.hidden = true;
      if (els.authBrowserLink) {
        els.authBrowserLink.hidden = !embedded;
      }
    }
  }

  function applyRemoteTopic(remote) {
    if (!remote || typeof remote !== 'object') return;
    const slug = remote.activeTopic;
    if (slug === 'fp') {
      state.activeTopic = 'first-principles';
      state.activeFpPart = 1;
    } else if (slug === 'fp2') {
      state.activeTopic = 'first-principles';
      state.activeFpPart = 2;
    } else if (slug === 'so') {
      state.activeTopic = 'second-order';
      state.activeSoPart = 1;
    } else if (slug === 'so2') {
      state.activeTopic = 'second-order';
      state.activeSoPart = 2;
    } else if (slug === 'sys') {
      state.activeTopic = 'systems-thinking';
      state.activeSysPart = 1;
    } else if (slug === 'sys2') {
      state.activeTopic = 'systems-thinking';
      state.activeSysPart = 2;
    } else if (slug === 'gt') {
      state.activeTopic = 'game-theory';
      state.activeGtPart = 1;
    } else if (slug === 'gt2') {
      state.activeTopic = 'game-theory';
      state.activeGtPart = 2;
    } else if (
      slug === 'first-principles' ||
      slug === 'second-order' ||
      slug === 'systems-thinking' ||
      slug === 'game-theory'
    ) {
      state.activeTopic = slug;
      if (remote.activeFpPart === 1 || remote.activeFpPart === 2) {
        state.activeFpPart = remote.activeFpPart;
      }
      if (remote.activeSoPart === 1 || remote.activeSoPart === 2) {
        state.activeSoPart = remote.activeSoPart;
      }
      if (remote.activeSysPart === 1 || remote.activeSysPart === 2) {
        state.activeSysPart = remote.activeSysPart;
      }
      if (remote.activeGtPart === 1 || remote.activeGtPart === 2) {
        state.activeGtPart = remote.activeGtPart;
      }
    }
  }

  function applyRemoteMerge(remote) {
    if (!remote || typeof remote !== 'object') return;
    isApplyingRemoteMerge = true;
    try {
      const validFpIds = new Set(FP_SESSIONS.map((s) => s.id));
      const validFp2Ids = new Set(FP2_SESSIONS.map((s) => s.id));
      const validSoIds = new Set(SO_SESSIONS.map((s) => s.id));
      const validSo2Ids = new Set(SO2_SESSIONS.map((s) => s.id));
      const validSysIds = new Set(SYS_SESSIONS.map((s) => s.id));
      const validSys2Ids = new Set(SYS2_SESSIONS.map((s) => s.id));
      const validGtIds = new Set(GT_SESSIONS.map((s) => s.id));
      const validGt2Ids = new Set(GT2_SESSIONS.map((s) => s.id));
      const mergeIds = (localArr, remoteArr, validSet) =>
        Array.from(
          new Set(
            [...(Array.isArray(localArr) ? localArr : []), ...(Array.isArray(remoteArr) ? remoteArr : [])].filter(
              (id) => validSet.has(id)
            )
          )
        );
      const cleanStrings = (arr) =>
        Array.from(
          new Set(
            (Array.isArray(arr) ? arr : [])
              .filter((s) => typeof s === 'string' && s.trim())
              .map((s) => s.trim().slice(0, 32))
          )
        ).slice(0, MAX_RULES_LIST);
      const mergeStrings = (localArr, remoteArr) =>
        cleanStrings([
          ...(Array.isArray(localArr) ? localArr : []),
          ...(Array.isArray(remoteArr) ? remoteArr : [])
        ]);

      state.completedIds = mergeIds(state.completedIds, remote.completedIds, validFpIds);
      state.completedFp2Ids = mergeIds(state.completedFp2Ids, remote.completedFp2Ids, validFp2Ids);
      state.completedSecondOrderIds = mergeIds(
        state.completedSecondOrderIds,
        remote.completedSecondOrderIds,
        validSoIds
      );
      state.completedSo2Ids = mergeIds(state.completedSo2Ids, remote.completedSo2Ids, validSo2Ids);
      state.completedSystemsIds = mergeIds(
        state.completedSystemsIds,
        remote.completedSystemsIds,
        validSysIds
      );
      state.completedSys2Ids = mergeIds(state.completedSys2Ids, remote.completedSys2Ids, validSys2Ids);
      state.completedGameTheoryIds = mergeIds(
        state.completedGameTheoryIds,
        remote.completedGameTheoryIds,
        validGtIds
      );
      state.completedGt2Ids = mergeIds(state.completedGt2Ids, remote.completedGt2Ids, validGt2Ids);

      state.fp2UnlockedEarly = Boolean(state.fp2UnlockedEarly || remote.fp2UnlockedEarly);
      state.so2UnlockedEarly = Boolean(state.so2UnlockedEarly || remote.so2UnlockedEarly);
      state.sys2UnlockedEarly = Boolean(state.sys2UnlockedEarly || remote.sys2UnlockedEarly);
      state.gt2UnlockedEarly = Boolean(state.gt2UnlockedEarly || remote.gt2UnlockedEarly);
      state.secondOrderUnlockedEarly = Boolean(
        state.secondOrderUnlockedEarly || remote.secondOrderUnlockedEarly
      );
      state.systemsUnlockedEarly = Boolean(
        state.systemsUnlockedEarly || remote.systemsUnlockedEarly
      );
      state.gameTheoryUnlockedEarly = Boolean(
        state.gameTheoryUnlockedEarly || remote.gameTheoryUnlockedEarly
      );

      if (remote._authoritativeRules === true) {
        if (Array.isArray(remote.savedRules)) {
          state.savedRules = cleanStrings(remote.savedRules);
        }
        if (Array.isArray(remote.usedRules)) {
          state.usedRules = cleanStrings(remote.usedRules);
        }
      } else {
        state.savedRules = mergeStrings(state.savedRules, remote.savedRules);
        state.usedRules = mergeStrings(state.usedRules, remote.usedRules);
      }

      state.activityDates = sanitizeActivityDates([
        ...state.activityDates,
        ...(Array.isArray(remote.activityDates) ? remote.activityDates : [])
      ]);
      const stats = computeStreakStats(state.activityDates);
      state.streakCurrent = stats.streakCurrent;
      state.streakLongest = Math.max(
        clampStreakValue(state.streakLongest),
        stats.streakLongest,
        clampStreakValue(remote.streakLongest)
      );
      state.day = Math.max(1, state.streakCurrent || state.activityDates.length || 1);

      if (typeof remote.soundOn === 'boolean') {
        state.soundOn = remote.soundOn;
      }
      if (!document.body.classList.contains('modal-open')) {
        applyRemoteTopic(remote);
      }

      if (Array.isArray(remote.savedPeels)) {
        state.savedPeels = sanitizeWorkbenchList(remote.savedPeels, 'peel');
      }
      if (Array.isArray(remote.savedBreakdowns)) {
        state.savedBreakdowns = sanitizeWorkbenchList(remote.savedBreakdowns, 'bd');
      }
      if (Array.isArray(remote.savedChains)) {
        state.savedChains = sanitizeWorkbenchList(remote.savedChains, 'chain');
      }
      if (Array.isArray(remote.savedSo2Maps)) {
        state.savedSo2Maps = sanitizeWorkbenchList(remote.savedSo2Maps, 'so2');
      }
      if (Array.isArray(remote.savedSystems)) {
        state.savedSystems = sanitizeWorkbenchList(remote.savedSystems, 'sys');
      }
      if (Array.isArray(remote.savedSys2Blueprints)) {
        state.savedSys2Blueprints = sanitizeWorkbenchList(remote.savedSys2Blueprints, 'sys2');
      }
      if (Array.isArray(remote.savedGtPlaybooks)) {
        state.savedGtPlaybooks = sanitizeWorkbenchList(remote.savedGtPlaybooks, 'gt');
      }
      if (Array.isArray(remote.savedGt2Mechanisms)) {
        state.savedGt2Mechanisms = sanitizeWorkbenchList(remote.savedGt2Mechanisms, 'gt2');
      }
      if (typeof remote.updatedAt === 'string' && remote.updatedAt) {
        state.updatedAt = remote.updatedAt;
      }

      saveState({ skipCloud: true });
      renderAll();
      const bridge = getSyncBridge();
      if (bridge && typeof bridge.getSyncStatus === 'function') {
        updateSyncStatusUi(bridge.getSyncStatus());
      }
    } finally {
      isApplyingRemoteMerge = false;
    }
  }

  function bindSyncBridge(bridge) {
    if (!bridge || syncBridgeInitialized) return;
    syncBridgeInitialized = true;
    updateAuthUi(typeof bridge.getUser === 'function' ? bridge.getUser() : null);
    if (typeof bridge.onAuthChange === 'function') {
      bridge.onAuthChange((user) => {
        updateAuthUi(user);
      });
    }
    if (typeof bridge.onSyncStatusChange === 'function') {
      bridge.onSyncStatusChange((status) => {
        updateSyncStatusUi(status);
      });
    }
    if (typeof bridge.startSync === 'function') {
      bridge.startSync(() => state, applyRemoteMerge);
    }
  }

  function ensureSyncBridge() {
    const existing = getSyncBridge();
    if (existing) {
      bindSyncBridge(existing);
      return Promise.resolve(existing);
    }
    if (syncBridgeLoadPromise) return syncBridgeLoadPromise;
    syncBridgeLoadPromise = new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = SYNC_SCRIPT_SRC;
      script.async = true;
      script.onload = () => {
        const loaded = getSyncBridge();
        if (loaded) bindSyncBridge(loaded);
        resolve(loaded || null);
      };
      script.onerror = () => {
        syncBridgeLoadPromise = null;
        resolve(null);
      };
      document.head.appendChild(script);
    });
    return syncBridgeLoadPromise;
  }

  async function handleGoogleSignIn() {
    if (authBusy) return;
    authBusy = true;
    showAuthError('', false);
    if (els.authSigninAction) els.authSigninAction.disabled = true;
    if (els.syncNudgeSignin) els.syncNudgeSignin.disabled = true;

    try {
      const bridge = await ensureSyncBridge();
      if (!bridge || typeof bridge.signIn !== 'function') {
        toggleAuthPopover(true);
        showAuthError('Sign-in is unavailable while offline. Your progress stays saved on this device.', false);
        return;
      }
      const res = await bridge.signIn();
      if (res && res.ok) {
        sfx.lock();
        toggleAuthPopover(false);
        return;
      }
      if (res && res.redirected) {
        return;
      }
      const embedded = typeof bridge.isEmbedded === 'function' && bridge.isEmbedded();
      const code = (res && res.code) || 'auth/unknown';
      const standaloneUrl = safeStandaloneUrl(
        (res && res.standaloneUrl) ||
          (typeof bridge.getStandaloneUrl === 'function' ? bridge.getStandaloneUrl() : '')
      );
      let msg = 'Could not sign in right now. Your progress stays saved on this device.';
      let showLink = false;
      if (code === 'auth/popup-closed-by-user' && !embedded) {
        msg = 'Sign-in was canceled. Your progress stays saved on this device.';
      } else if (code === 'auth/cancelled-popup-request') {
        msg = 'Another sign-in window is already open. Please finish or close it and try again.';
      } else if (code === 'auth/network-request-failed') {
        msg = 'Network error—check your connection and try again. Your progress stays saved on this device.';
      } else if (code === 'auth/unauthorized-domain') {
        msg = 'Sign-in is only enabled on the official Cairn address.';
        showLink = true;
      } else if (code === 'auth/user-disabled') {
        msg = 'This account has been disabled. Your local progress stays saved on this device.';
      } else if (embedded || (res && res.needsExternalBrowser)) {
        msg = 'Pop-up sign-in is blocked in this view. Open Cairn in a full browser tab to sign in.';
        showLink = true;
      }
      toggleAuthPopover(true);
      showAuthError(msg, showLink, standaloneUrl);
    } catch (_err) {
      toggleAuthPopover(true);
      showAuthError(
        'Could not sign in right now. Your progress stays saved on this device.',
        isLikelyEmbeddedView(),
        window.location.href
      );
    } finally {
      authBusy = false;
      if (els.authSigninAction) els.authSigninAction.disabled = false;
      if (els.syncNudgeSignin) els.syncNudgeSignin.disabled = false;
    }
  }

  async function handleGoogleSignOut() {
    const bridge = getSyncBridge();
    if (!bridge || typeof bridge.signOut !== 'function' || authBusy) return;
    authBusy = true;
    cancelPendingProfileSync();
    if (els.authSignoutAction) els.authSignoutAction.disabled = true;
    try {
      const res = await bridge.signOut();
      if (!res || !res.ok) {
        showAuthError('Could not sign out right now. Please try again.', false);
        return;
      }
      // CRN-01: Clear localStorage and in-memory state immediately so User A's briefs never leak to User B
      resetLocalStateToDefaults({ clearStorage: true });
      updateAuthUi(null);
      sfx.click();
      showAuthError('Signed out. Your synced progress remains safely backed up in your account.', false);
    } catch (_err) {
      showAuthError('Could not sign out right now. Please try again.', false);
    } finally {
      authBusy = false;
      if (els.authSignoutAction) els.authSignoutAction.disabled = false;
    }
  }

  async function handleDeleteAccountAndData() {
    const bridge = getSyncBridge();
    if (!bridge || typeof bridge.deleteAccountAndCloudData !== 'function' || authBusy) return;
    authBusy = true;
    cancelPendingProfileSync();
    if (els.authDeleteConfirmBtn) els.authDeleteConfirmBtn.disabled = true;
    if (els.authSignoutAction) els.authSignoutAction.disabled = true;
    showAuthError('Deleting your account and synced data...', false);
    try {
      const res = await bridge.deleteAccountAndCloudData();
      if (res && res.ok) {
        resetLocalStateToDefaults({ clearStorage: true });
        updateAuthUi(null);
        sfx.click();
        showAuthError('Your account and synced data have been permanently deleted.', false);
      } else {
        showAuthError(
          'Could not delete your account right now. Please sign in again and retry.',
          false
        );
      }
    } catch (_err) {
      showAuthError('Could not delete your account right now. Please try again.', false);
    } finally {
      authBusy = false;
      if (els.authDeleteConfirmBtn) els.authDeleteConfirmBtn.disabled = false;
      if (els.authSignoutAction) els.authSignoutAction.disabled = false;
    }
  }

  function exportLocalBackupJson() {
    try {
      const payload = {
        app: 'Cairn',
        exportedAt: new Date().toISOString(),
        schemaVersion: 1,
        data: state
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cairn-backup-${getLocalDateKey()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      sfx.lock();
      showAuthError('Backup downloaded.', false);
    } catch (_err) {
      showAuthError('Could not export backup on this browser.', false);
    }
  }

  function handleImportBackupFile(file) {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showAuthError('Backup file is too large (max 2 MB).', false);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const candidate =
          parsed && typeof parsed === 'object' && parsed.data && typeof parsed.data === 'object'
            ? parsed.data
            : parsed;
        if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
          throw new Error('invalid');
        }
        const clean = parseStateSnapshot(candidate);
        for (const key of Object.keys(state)) {
          delete state[key];
        }
        Object.assign(state, clean);
        saveState();
        renderAll();
        sfx.celebrate();
        showAuthError('Backup imported cleanly.', false);
      } catch (_err) {
        showAuthError('That file is not a valid Cairn backup JSON.', false);
      }
    };
    reader.onerror = () => {
      showAuthError('Could not read that backup file.', false);
    };
    reader.readAsText(file);
  }

  function handleResetLocalProgress() {
    if (
      typeof window.confirm === 'function' &&
      !window.confirm('Clear all Cairn progress and saved briefs stored on this browser?')
    ) {
      return;
    }
    resetLocalStateToDefaults({ clearStorage: true });
    sfx.click();
    showAuthError('Local browser progress cleared.', false);
  }

  function initCloudSync() {
    const existing = getSyncBridge();
    if (existing) {
      bindSyncBridge(existing);
      return;
    }
    // CRN-06: Only load sync script automatically if this browser previously opted into Sign In
    updateAuthUi(null);
    if (hasStoredAuthHint()) {
      ensureSyncBridge().catch(() => {});
    }
  }

  // CRN-31: Synchronize state and sign-out wipes across multiple open tabs
  window.addEventListener('storage', (e) => {
    if (!e || e.key !== STORAGE_KEY) return;
    if (e.newValue === null) {
      resetLocalStateToDefaults({ clearStorage: false });
      return;
    }
    try {
      const next = parseStateSnapshot(JSON.parse(e.newValue));
      for (const key of Object.keys(state)) {
        delete state[key];
      }
      Object.assign(state, next);
      renderAll();
    } catch {
      // ignore invalid cross-tab payload
    }
  });

  window.addEventListener('online', () => {
    const bridge = getSyncBridge();
    if (isUserSignedIn() && bridge && typeof bridge.getSyncStatus === 'function') {
      updateSyncStatusUi(bridge.getSyncStatus());
    }
  });

  window.addEventListener('offline', () => {
    if (isUserSignedIn()) {
      updateSyncStatusUi('offline');
    }
  });

  // CRN-19: Lightweight global error recovery so transient exceptions never wedge controls
  window.addEventListener('error', () => {
    authBusy = false;
    if (typeof peelAnimating !== 'undefined') peelAnimating = false;
  });
  window.addEventListener('unhandledrejection', () => {
    authBusy = false;
    if (typeof peelAnimating !== 'undefined') peelAnimating = false;
  });

  if (els.authSyncBtn) {
    els.authSyncBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sfx.click();
      toggleAuthPopover();
    });
  }

  document.addEventListener('click', (e) => {
    if (
      els.authPopover &&
      !els.authPopover.hidden &&
      !els.authPopover.contains(e.target) &&
      !els.authSyncBtn.contains(e.target)
    ) {
      toggleAuthPopover(false);
    }
  });

  if (els.authSigninAction) {
    els.authSigninAction.addEventListener('click', handleGoogleSignIn);
  }

  if (els.authSignoutAction) {
    els.authSignoutAction.addEventListener('click', handleGoogleSignOut);
  }

  if (els.authDeleteAccountAction) {
    els.authDeleteAccountAction.addEventListener('click', () => {
      sfx.click();
      if (els.authDeleteConfirm) {
        els.authDeleteConfirm.hidden = !els.authDeleteConfirm.hidden;
      }
    });
  }

  if (els.authDeleteCancelBtn) {
    els.authDeleteCancelBtn.addEventListener('click', () => {
      sfx.click();
      if (els.authDeleteConfirm) els.authDeleteConfirm.hidden = true;
    });
  }

  if (els.authDeleteConfirmBtn) {
    els.authDeleteConfirmBtn.addEventListener('click', handleDeleteAccountAndData);
  }

  if (els.authExportBackupBtn) {
    els.authExportBackupBtn.addEventListener('click', exportLocalBackupJson);
  }

  if (els.authExportBackupSignedIn) {
    els.authExportBackupSignedIn.addEventListener('click', exportLocalBackupJson);
  }

  if (els.authImportBackupBtn && els.authImportBackupInput) {
    els.authImportBackupBtn.addEventListener('click', () => {
      els.authImportBackupInput.value = '';
      els.authImportBackupInput.click();
    });
    els.authImportBackupInput.addEventListener('change', (e) => {
      const file = e.target && e.target.files && e.target.files[0];
      if (file) handleImportBackupFile(file);
    });
  }

  if (els.authResetLocalBtn) {
    els.authResetLocalBtn.addEventListener('click', handleResetLocalProgress);
  }

  if (els.syncNudgeSignin) {
    els.syncNudgeSignin.addEventListener('click', handleGoogleSignIn);
  }

  if (els.syncNudgeDismiss) {
    els.syncNudgeDismiss.addEventListener('click', () => {
      sfx.click();
      syncNudgeDismissed = true;
      if (els.syncNudgeBanner) els.syncNudgeBanner.hidden = true;
    });
  }

  // Global Escape key closes any open modal/popover
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (els.authPopover && !els.authPopover.hidden) {
        toggleAuthPopover(false);
        if (els.authSyncBtn) els.authSyncBtn.focus();
      } else if (!els.topicPopover.hidden) {
        toggleTopicPopover(false);
        els.topicBtn.focus();
      } else if (!els.sessionModal.hidden) {
        closeSessionModal();
      } else if (!els.applyModal.hidden) {
        closeApplyModal();
      } else if (els.applyFp2Modal && !els.applyFp2Modal.hidden) {
        closeApplyFp2Modal();
      } else if (els.applySo2Modal && !els.applySo2Modal.hidden) {
        closeApplySo2Modal();
      } else if (els.applySys2Modal && !els.applySys2Modal.hidden) {
        closeApplySys2Modal();
      } else if (els.applyGtModal && !els.applyGtModal.hidden) {
        closeApplyGtModal();
      } else if (els.applyGt2Modal && !els.applyGt2Modal.hidden) {
        closeApplyGt2Modal();
      } else if (els.gtModal && !els.gtModal.hidden) {
        closeGtTeaserModal();
      } else if (els.gt2Modal && !els.gt2Modal.hidden) {
        closeGt2TeaserModal();
      } else if (els.fp2Modal && !els.fp2Modal.hidden) {
        closeFp2TeaserModal();
      } else if (els.so2Modal && !els.so2Modal.hidden) {
        closeSo2TeaserModal();
      } else if (els.sys2Modal && !els.sys2Modal.hidden) {
        closeSys2TeaserModal();
      } else if (!els.applySoModal.hidden) {
        closeApplySoModal();
      } else if (!els.applySysModal.hidden) {
        closeApplySysModal();
      } else if (!els.secondOrderModal.hidden) {
        closeSecondOrderTeaserModal();
      } else if (!els.systemsModal.hidden) {
        closeSystemsTeaserModal();
      } else if (!els.inversionModal.hidden) {
        closeInversionModal();
      }
    }
  });

  // Keep SVG S-curve synced on resize
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (resizeTimer) cancelAnimationFrame(resizeTimer);
    resizeTimer = requestAnimationFrame(drawWindingCurve);
  });

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => drawWindingCurve());
    ro.observe(els.windingStage);
  }

  // =========================================================================
  // Initial Boot
  // =========================================================================

  renderAll();
  initCloudSync();

  if (
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator &&
    (window.location.protocol === 'https:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1')
  ) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }
})();
