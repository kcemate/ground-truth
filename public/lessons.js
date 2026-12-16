// Ground Truth course content. Static lessons, no AI calls.
window.GT_LESSONS = [
  {
    id: 1,
    title: "Copying vs. thinking it through",
    rule: "When you do something because others do it, stop and check if their reasons still fit you.",
    body: [
      "Most of the time we solve problems by copying. We see how other teams, other companies, or the person before us handled it, and we do about the same. For small, everyday choices this is fine. It saves time.",
      "Copying breaks down when a problem is hard, new, or stuck. When you copy someone's answer, you also copy every belief behind it, including the wrong ones. And because you never looked at those reasons, you cannot tell when they stop being true for you.",
      "First principles thinking is the other way. You break the problem down to the few things you know are true, then build your own answer up from those."
    ],
    example: {
      title: "Work example",
      text: "A new team lead runs the same Monday meeting, with the same slide deck and the same agenda, that the last team lead ran. It feels safe, because it worked before. But nobody has asked if this team still needs it, or if the people in the room use what is shared. The meeting was copied, not thought through."
    },
    practice: {
      prompt: "Name one thing you do at work, or in daily life, just because it is how it has always been done. Why do you think it started?",
      coach: "The learner names a habit they copied and why it may have started. Push back if the reason is vague or is itself just 'that is how it is done'. Ask how they could check if the original reason still holds."
    },
    week: "This week, pick one routine you follow and ask the person who runs it: \"Why do we do it this way?\""
  },
  {
    id: 2,
    title: "What a first principle is",
    rule: "Keep asking what each belief rests on, until you reach something you cannot break down any further.",
    body: [
      "A first principle is a fact that cannot be broken down any further. It does not depend on anyone's opinion, or on how things are usually done.",
      "Every belief you hold sits on top of other beliefs. If you keep asking what each one rests on, you eventually reach the bottom. Those bottom facts are your first principles. Everything above them can change, even if it has been done the same way for years."
    ],
    example: {
      title: "Work example",
      text: "\"We must get sign-off from three managers\" is a belief. It rests on \"mistakes are common.\" That rests on \"one bad order went out two years ago.\" The bottom fact is that one order went wrong once. Everything built on top of it, like three sign-offs, is open to change."
    },
    practice: {
      prompt: "Pick one rule or belief at your work. Ask yourself: what does this rest on? Then what does that rest on? Write the chain.",
      coach: "The learner writes a chain of beliefs under a rule. Push back if the chain stops at another opinion instead of a basic fact. Point to where they could dig one level deeper."
    },
    week: "This week, take one rule you follow and write down what it rests on, in two or three steps."
  },
  {
    id: 3,
    title: "Facts vs. assumptions",
    rule: "Only count something as a fact if you checked it yourself. Everything else is an assumption.",
    body: [
      "Most of what people \"know\" about a problem is not a fact. It is an assumption: something they believe without having checked it. From the inside, assumptions feel exactly like facts. That is why they are so hard to spot.",
      "A simple habit helps. Write down everything you believe about the problem, one belief per line. Next to each one, write \"fact\" or \"assumption.\" Be strict. If you did not check it, it is an assumption."
    ],
    example: {
      title: "Money example",
      text: "Someone says, \"We cannot afford to switch phone plans.\" They have never compared prices. The fact is what they pay today. \"Switching costs more\" is an assumption, until they check."
    },
    practice: {
      prompt: "Think of a problem you have right now. Write three things you believe about it. Mark each one fact or assumption.",
      coach: "The learner lists beliefs and marks them fact or assumption. Push back on any 'fact' that they have not actually checked, or that rests on what others say."
    },
    week: "This week, write down three beliefs about one problem and mark each as fact or assumption."
  },
  {
    id: 4,
    title: "Five questions that break an assumption",
    rule: "Before a big decision, run the belief it depends on most through all five questions.",
    body: [
      "When you are not sure if something is a fact or an assumption, these five questions usually tell you:",
      "1. How do I know this is true? If the answer is \"everyone says so,\" it is an assumption.",
      "2. Where did this belief come from? Many beliefs started with one person or one event, a long time ago.",
      "3. Who gains if I believe it? A belief that helps someone else deserves a closer look.",
      "4. What would prove it wrong? If you cannot think of anything that would, you have not really checked it.",
      "5. What would I do if it were not true? The answer often shows an option you have been ignoring."
    ],
    example: {
      title: "Career example",
      text: "\"I cannot move into a new role until I finish a certificate.\" How do you know? A coworker said so. Where did it come from? One job post. Who gains? The company selling the certificate. What would prove it wrong? A person who moved without one. What if it were not true? You could ask for a small project in that team now."
    },
    practice: {
      prompt: "Pick one belief that is holding back a decision. Answer the five questions about it, even briefly.",
      coach: "The learner tests one belief with the five questions. Push back on answers like 'everyone knows' or 'it is required', and point to the question they skipped or answered weakly."
    },
    week: "This week, take one belief behind a decision you are putting off, and answer all five questions."
  },
  {
    id: 5,
    title: "Ask why until you hit the bottom",
    rule: "When a problem keeps coming back, ask why it happens, then ask why about your answer. Stop when you reach something you can change directly.",
    body: [
      "A quick way to dig under a problem is to ask why it happens, then ask why again about the answer, and keep going. Toyota made this a standard method in its factories and called it the Five Whys, because about five rounds is often enough to reach the real cause.",
      "The goal is not to blame anyone. It is to find the cause you can actually fix."
    ],
    example: {
      title: "Work example",
      text: "A support team misses its reply-time target every Friday. Why? Tickets pile up on Thursday night. Why? Only one person checks the shared inbox after lunch. Why? The rota was written when the team was half its size. The cause is not lazy staff. It is an old rota, and that can be changed directly."
    },
    practice: {
      prompt: "Pick a problem that keeps coming back for you. Ask why at least three times and write each answer.",
      coach: "The learner writes a chain of whys. Push back if they stop at a person or a vague cause like 'no time', and ask what they could change directly."
    },
    week: "This week, take one repeat problem and write five whys for it."
  },
  {
    id: 6,
    title: "Break it into parts",
    rule: "Split the problem into its parts and look at each one on its own. The part that costs the most is often not the one you expected.",
    body: [
      "A big problem is hard to think about as one thing. Broken into parts, it usually turns out to be several smaller problems, and some of them are much easier than the whole.",
      "In the early 2000s, Elon Musk wanted to send rockets to space and found that buying one would cost a huge amount. Instead of accepting that price, he asked what a rocket is actually made of. The raw materials cost only a small part of the price of a finished rocket. Most of the cost came from how rockets had always been built and sold, not from what they were made of."
    ],
    example: {
      title: "Work example",
      text: "A manager says, \"Our team offsite costs too much.\" Broken into parts, the cost is travel, hotel, food, room hire, and outside speakers. It turns out the outside speakers cost more than the hotel and food together. The fix is not a cheaper hotel. It is to look at the speakers."
    },
    practice: {
      prompt: "Pick something at work that costs a lot of time or money. Break it into its parts. Which part is the biggest?",
      coach: "The learner breaks a cost or task into parts. Push back if the parts are too big or vague, or if they guess the biggest part without any numbers."
    },
    week: "This week, break one big cost or task into parts and write down which part is biggest."
  },
  {
    id: 7,
    title: "Find the real goal",
    rule: "Before you look for solutions, write down what you really want, in a way that does not name any solution.",
    body: [
      "People often mix up what they want with the way they assume they will get it. Once the two are mixed up, they only look for solutions that look like their first idea.",
      "There is an old saying in marketing: people do not want a drill, they want a hole in the wall. The drill is only one way to get the hole. A person who knows they want a hole might use an adhesive hook, or hang the picture another way. Asking what you really want opens up answers your first idea had hidden."
    ],
    example: {
      title: "Work example",
      text: "A team says, \"We need a new project tool.\" Ask what they really want: to see who is doing what, and what is late. That is the goal. A shared board they already have, updated every morning, might do the same job without a new tool."
    },
    practice: {
      prompt: "Think of something you or your team says you \"need.\" What is the real goal under it? Write it without naming a solution.",
      coach: "The learner separates a stated need from the real goal. Push back if their goal still names a tool, product, or fix."
    },
    week: "This week, take one request you hear at work and rewrite it as a goal with no solution in it."
  },
  {
    id: 8,
    title: "Real limits vs. old habits",
    rule: "When someone says \"that is just how it is done,\" ask who first decided it and why. If the reason no longer applies, neither does the rule.",
    body: [
      "Some limits come from facts, and you have to work around them. Laws, safety rules, and signed contracts are real limits.",
      "Other limits come from habit. Someone set them up long ago, for a reason that no longer exists, and everyone since has followed them without asking. These are inherited limits, and they can often go."
    ],
    example: {
      title: "Work example",
      text: "Every expense over $25 needs a director's signature. Someone asks why. It turns out the limit was set when the company had twelve people and the director paid every bill personally. Now there are four hundred staff, and the director signs hundreds of small forms each month without reading them. The limit is a habit, not a fact."
    },
    practice: {
      prompt: "Name one rule or limit that slows you down. Is it a real limit, like a law or safety rule, or an old habit? How do you know?",
      coach: "The learner sorts a limit into real or inherited. Push back if they call something real just because it is policy, and ask who set it and why."
    },
    week: "This week, find one rule that slows you down and ask who first set it, and why."
  },
  {
    id: 9,
    title: "Compare it to the minimum",
    rule: "For anything that takes a lot of your time or money, work out the smallest version that would still do the job. Then ask why you are doing more than that.",
    body: [
      "A useful test is to ask what the simplest, cheapest, or fastest version of something would be if you started from nothing. The gap between that minimum and what you do now shows how much of the current way is habit rather than need."
    ],
    example: {
      title: "Work example",
      text: "A project manager spends every Wednesday afternoon making a long slide deck for a monthly review. When they ask what the review is for, they learn the directors only want to know three things: is it on time, is it on budget, and what is blocked. The smallest version is one page with those three answers, which takes about twenty minutes."
    },
    practice: {
      prompt: "Pick one task that takes a lot of your time. What is the smallest version that would still do the job? Why are you doing more?",
      coach: "The learner finds the minimum version of a task. Push back if their 'minimum' still includes parts nobody uses, and ask who actually uses each part."
    },
    week: "This week, pick one recurring task and write the smallest version that would still do the job."
  },
  {
    id: 10,
    title: "Rebuild from the ground up",
    rule: "Once you have the facts, design your answer from them alone. Look at how others do it only after your answer is done.",
    body: [
      "Breaking a problem down is only half the work. The second half is putting the facts back together in a new way, without copying how it was done before.",
      "After finding that rocket materials cost so little, Musk did not try to buy rockets more cheaply. He started a company, SpaceX, that bought the raw materials and built most of the parts itself. Over the years it learned to land its boosters and fly them again, which older rocket makers had not done, and launch costs fell sharply.",
      "A good check is to explain your new answer in plain words. The physicist Richard Feynman found he could not prepare a lecture on one hard topic in simple terms, and took that as a sign that nobody, including him, fully understood it yet. If you cannot explain your plan simply, you probably have not broken it down far enough."
    ],
    example: {
      title: "Home example",
      text: "A family wants healthier dinners but keeps ordering takeout on busy nights. The facts: they have about fifteen minutes on weeknights, two kids who eat simple food, and a freezer. Built from those facts, the new plan is to cook big batches on Sunday and freeze portions, so a weeknight dinner is just reheating."
    },
    practice: {
      prompt: "Take a problem you have broken down. Using only the basic facts, describe a new way to handle it. Then explain it in one plain sentence.",
      coach: "The learner proposes a new approach built from facts. Push back if it just copies the old way, or if the explanation uses jargon or is hard to follow."
    },
    week: "This week, explain one plan of yours to someone in plain words, and notice where you get stuck."
  },
  {
    id: 11,
    title: "Test it small, and know when to skip",
    rule: "Find the one belief your new plan depends on most, and test it in a small, cheap way before you commit.",
    body: [
      "An answer built from first principles is only as good as the facts under it. If one of those \"facts\" turns out to be an assumption, the plan can fail even if the reasoning was careful. So test the belief your plan depends on most, in a small and cheap way.",
      "First principles thinking is slow and tiring. Doing it for every decision would leave no time for anything else, and copying what works is the right choice for most everyday decisions. It is worth the effort in three cases: when you are stuck and the usual answers have stopped working, when a decision is large and hard to undo, and when everyone around you does the same thing without being able to say why."
    ],
    example: {
      title: "Work example",
      text: "A sales team thinks a new email script will double replies. Instead of switching the whole team, one rep uses it with fifty leads for two weeks and compares reply rates. If it works, everyone switches. If not, they lost a little time, not a quarter."
    },
    practice: {
      prompt: "Think of a new plan or change you want to make. What belief does it depend on most? What small test could you run this week?",
      coach: "The learner names the key belief and a small test. Push back if the test is big, slow, or does not actually check that belief."
    },
    week: "This week, run one small test on a plan before you commit to it."
  },
  {
    id: 12,
    title: "Solve a real problem",
    rule: "Write the problem in one sentence, list what you believe, cross out what you have not checked, keep the facts, and build new answers from those.",
    final: true,
    body: [
      "Now put it all together on one real problem. It is easier on paper than in your head, because on paper you can see every belief at once.",
      "The coach will walk you through it one step at a time: name the problem, find the real goal, list what you believe, test each belief, get to the basic facts, delete what you do not need, rebuild, and pick a small first step. It will push back when an answer is vague or rests on habit. At the end you get a one-page summary.",
      "Asking basic questions can feel awkward, especially at work. That awkward feeling is usually a sign you are asking about something nobody has checked in a long time. Often, nobody else knows the answer either."
    ],
    example: {
      title: "Worked case: the weekly team update",
      text: "A team spends hours each week writing updates for their director. They believe the director reads every word and that updates must be written. When they ask, the director says they only skim for risks and deadlines. The facts: the director needs risks and deadlines, and a short list can show both. The rebuilt plan is a five-line update with risks and dates, which takes minutes instead of hours."
    },
    week: "This week, use the coach on one real problem, then do the first next step from your summary."
  }
];
