// English edition of advanced-behaviors.js. Same ids, topics, levels and answer order.
// Correct option is stored first and moved by behaviorItem before display.
export const advancedBehaviors = [
  {
    "id": "beh_l2_01",
    "topic": "confirmation",
    "difficulty": 2,
    "evidence": "Salma is convinced that most of the café's customers find the price fair. She asked her friends who go there and ignored objections from other customers.",
    "question": "How can she test her view about this week's customers fairly?",
    "options": [
      "Ask a random sample of this week's customers about the price and record every answer",
      "Ask her friends about the price on different days of the week",
      "Compare the number of price complaints this week with last week",
      "Ask customers who came back more than once why they came back"
    ],
    "answer": 0,
    "explanation": "Friends or regular customers may see things differently from everyone else. The number of complaints alone doesn't say how many people find the price fair."
  },
  {
    "id": "beh_l2_02",
    "topic": "confounding",
    "difficulty": 2,
    "evidence": "The manager noticed that Hassan's deliveries are late more often than Ali's. Hassan delivers bigger orders on busier roads.",
    "question": "Which comparison reduces the effect of the road and the order size together?",
    "options": [
      "Trips for both on the same road and traffic, with similar loads",
      "Trips for both with the same load, on any road",
      "Trips for both on the same street, whatever the load",
      "All of each driver's trips this month, even if the mix is different"
    ],
    "answer": 0,
    "explanation": "If we only keep the load the same, traffic is still a possible explanation. If we only keep the road the same, the loads are still different."
  },
  {
    "id": "beh_l2_03",
    "topic": "small-sample",
    "difficulty": 2,
    "evidence": "A coach picked Maha to take the deciding shots after she scored twice in a calm practice. He wants to know how steady she is under match pressure.",
    "question": "Which record would help him most?",
    "options": [
      "Her success rate on deciding shots across many matches of similar difficulty",
      "Her number of successful shots in longer practices without an opponent",
      "Her success rate in the first two minutes of each match",
      "The team's results in every match she played"
    ],
    "answer": 0,
    "explanation": "The coach is asking about Maha's play under pressure. The team's wins, or many attempts in a calm practice, don't measure that situation directly."
  },
  {
    "id": "beh_l2_04",
    "topic": "base-rate",
    "difficulty": 2,
    "evidence": "A company has 100 employees. The programming team has 5 people, and 3 of them like puzzles. In the rest of the company, 27 like puzzles. A person is picked at random from the puzzle fans.",
    "question": "What is the chance this person is on the programming team?",
    "options": [
      "10% of the puzzle fans",
      "5% of the puzzle fans",
      "60% of the puzzle fans",
      "3% of the puzzle fans"
    ],
    "answer": 0,
    "explanation": "The pick is from 30 people who like puzzles, and 3 of them are programmers. So 3 out of 30, which is 10%. The 60% is the share of puzzle fans inside the team."
  },
  {
    "id": "beh_l2_05",
    "topic": "small-sample",
    "difficulty": 2,
    "evidence": "All four players in a new coach's group reached the final. Another coach got 12 of her 20 players there. Their starting levels are unknown.",
    "question": "What is the most accurate description of what we know?",
    "options": [
      "The first coach's rate is higher, but this comparison alone doesn't settle who is better",
      "The first coach is better because all her players made it",
      "The second coach is better because she got more players to the final",
      "Both are equally good because both have players in the final"
    ],
    "answer": 0,
    "explanation": "A result from four players depends heavily on a single player. We also don't know each group's level before the training."
  },
  {
    "id": "beh_l2_06",
    "topic": "confounding",
    "difficulty": 2,
    "evidence": "The morning team finishes more requests than the evening team. It turns out the supervisor hands out the easy requests early in the day.",
    "question": "How can we compare the two teams' speed more fairly?",
    "options": [
      "Compare how long requests of the same difficulty take in both shifts",
      "Compare the number of requests finished in each shift for a month",
      "Compare the fastest morning employee with the fastest evening employee",
      "Work out each team's share of the day's total requests"
    ],
    "answer": 0,
    "explanation": "If the easier requests always come in the morning, counting again will repeat the same gap. Keeping the difficulty the same lets us compare speed."
  },
  {
    "id": "beh_l2_07",
    "topic": "alternatives",
    "difficulty": 2,
    "evidence": "After Sameh changed how he displays his product, his sales went up. On the same day, a general discount started for all sellers.",
    "question": "Which comparison helps separate the effect of the display from the discount?",
    "options": [
      "Compare the change in his sales with similar coworkers who kept their display, under the same discount",
      "Compare Sameh's sales after the discount with his sales before it only",
      "Compare his total sales after the discount with the top seller on the team",
      "Ask his new customers whether they noticed the discount"
    ],
    "answer": 0,
    "explanation": "Everyone got the discount. If his coworkers went up by the same amount, the evidence that his display made a special difference is weaker."
  },
  {
    "id": "beh_l2_08",
    "topic": "independent-evidence",
    "difficulty": 2,
    "evidence": "Three judges scored a project. The second and third read the first judge's opinion before writing theirs, and the scores came out close.",
    "question": "How can we reduce the first judge's influence on the others next round?",
    "options": [
      "Each judge hands in a score before seeing anyone else's",
      "Hide the name of the first judge but keep the score visible",
      "Add more judges and show everyone the first score",
      "Discuss the first score, then each judge writes a score alone"
    ],
    "answer": 0,
    "explanation": "Even without a name, the first score can steer the others. Handing in scores before sharing them prevents that influence."
  },
  {
    "id": "beh_l2_09",
    "topic": "confirmation",
    "difficulty": 2,
    "evidence": "A manager is convinced that working from home lowers output. He asked employees only about the problems that slow them down at home.",
    "question": "If output means correct requests per hour, how can we test his view directly?",
    "options": [
      "Compare the same employees' output in both places, with requests of similar difficulty",
      "Ask the same employees about the pros and cons of each place",
      "Compare total requests in both places without counting working hours",
      "Count each employee's online hours at home and at the office"
    ],
    "answer": 0,
    "explanation": "Opinions about the workplace are not the same as correct requests per hour. Comparing the same people on similar tasks measures what we need directly."
  },
  {
    "id": "beh_l2_10",
    "topic": "surprise-change",
    "difficulty": 2,
    "evidence": "Laila usually answers work requests within an hour. Today she said she would leave her phone outside a meeting from 10 to 12, and it is her only way to reply. You sent her a message at 10:30.",
    "question": "If the meeting ends on time, when is her first chance to reply?",
    "options": [
      "At 12, when she comes out",
      "At 11:30, based on her habit",
      "At 1, after adding a full hour",
      "At 12:30, to make up for the waiting time"
    ],
    "answer": 0,
    "explanation": "Her first chance is the moment she gets her phone back. That doesn't guarantee she replies right away, and her habit is not a required waiting time."
  },
  {
    "id": "beh_l2_11",
    "topic": "small-sample",
    "difficulty": 2,
    "evidence": "A new player scored four goals in his first match. Teammates in the same position average one goal a match, and we have no other record for him.",
    "question": "Which forecast takes into account that we have seen only one match?",
    "options": [
      "Use his teammates' average as a starting point and adjust with each match",
      "Take four goals as a fixed rate until the end of the season",
      "Ignore the first match and treat his level as exactly the same as his teammates'",
      "Expect him not to score next time, to balance out the extra goals"
    ],
    "answer": 0,
    "explanation": "A strong start is useful information, but one match doesn't set a fixed rate. And no rule makes him make up for the goals with a match without scoring."
  },
  {
    "id": "beh_l2_12",
    "topic": "alternatives",
    "difficulty": 2,
    "evidence": "A restaurant owner put up his customers' nicest comments. He wants to know what share of customers were happy with the service this month.",
    "question": "Which method gives every customer in the month's record an equal chance of being picked?",
    "options": [
      "Draw names at random from a full list with each customer listed once",
      "Draw receipts at random, including repeat visits by the same customer",
      "Draw names from those who left a comment, positive or negative",
      "Ask everyone who came on the last day of the month"
    ],
    "answer": 0,
    "explanation": "Drawing receipts gives a bigger chance to people who visited more often. Listing each name once, with a random draw, gives everyone an equal chance."
  },
  {
    "id": "beh_l3_01",
    "topic": "alternatives",
    "difficulty": 3,
    "evidence": "After Nada took charge of the meeting, more people joined the discussion. In the same week, the team was split into smaller groups and the topic changed.",
    "question": "Which comparison tests Nada's effect while keeping the other factors the same?",
    "options": [
      "Swap who leads the discussion between Nada and a coworker, with the same group, topic and length",
      "Compare Nada's small meeting with the last big meeting before the change",
      "Keep the topic the same and let Nada lead only the smaller groups",
      "Keep the size the same and let her coworker lead only the harder topics"
    ],
    "answer": 0,
    "explanation": "Changing the group size or the topic along with the leader makes the explanation unclear. Swapping under similar conditions brings us closer to the effect of how the meeting is led."
  },
  {
    "id": "beh_l3_02",
    "topic": "base-rate",
    "difficulty": 3,
    "evidence": "At the library, 90 of every 100 borrowers return all their books on time. Late returns are more common among people who borrow more than 3 books. We picked a borrower at random and don't know how many books they have.",
    "question": "What is your starting estimate of the chance they return at least one book late?",
    "options": [
      "10% until we know how many books they have",
      "90% because that is the overall rate given",
      "More than 10% because they may have borrowed many books",
      "50% because we don't know which group they are in"
    ],
    "answer": 0,
    "explanation": "Out of every 100 borrowers, 10 were late with at least one book. The group that is late more often is already counted in that overall rate."
  },
  {
    "id": "beh_l3_03",
    "topic": "surprise-change",
    "difficulty": 3,
    "evidence": "Karim came to 2 of the first 4 practices. The other 6 practices moved to a better time, and he is expected to come to 5 of them.",
    "question": "If that forecast is right, what percentage of the month's practices will he have attended?",
    "options": [
      "70% of the practices",
      "50% of the practices",
      "About 83% of the practices",
      "90% of the practices"
    ],
    "answer": 0,
    "explanation": "He came to two and is expected at five, which makes seven out of ten. Five out of six is only about the remaining part."
  },
  {
    "id": "beh_l3_04",
    "topic": "confounding",
    "difficulty": 3,
    "evidence": "A school's grades went up after extra classes. In the same year, the exam became easier across the whole governorate, and some top students joined the school.",
    "question": "How can we reduce the effect of the easier exam and the new students together?",
    "options": [
      "Compare the improvement of returning students with similar students at schools without extra classes in the same governorate",
      "Compare the whole school's average this year with last year's",
      "Compare the new students' grades with the returning students' after the classes",
      "Compare returning students' grades before and after the classes at this school only"
    ],
    "answer": 0,
    "explanation": "Following the returning students reduces the effect of the top students who joined. Comparing with schools that sat the same exam accounts for the change in difficulty, though on its own it doesn't prove the cause."
  },
  {
    "id": "beh_l3_05",
    "topic": "base-rate",
    "difficulty": 3,
    "evidence": "Out of 1,000 invitations, only 10 people came, and each invitation went to a different person. 9 of those who came had confirmed, and so had 51 of those who didn't come. We picked a person at random from those who confirmed.",
    "question": "What is the chance they actually came?",
    "options": [
      "15% of those who confirmed",
      "90% of those who confirmed",
      "1% of those who confirmed",
      "85% of those who confirmed"
    ],
    "answer": 0,
    "explanation": "60 people confirmed, and 9 of them came, which is 15%. The 90% answers the reverse question: how many of those who came had confirmed?"
  },
  {
    "id": "beh_l3_06",
    "topic": "independent-evidence",
    "difficulty": 3,
    "evidence": "Two of your coworkers said Mona withdrew from the competition, and both heard it from the same organizer. A third coworker saw her leave the hall early without knowing why.",
    "question": "How many original sources clearly mentioned the withdrawal itself?",
    "options": [
      "One source, the organizer",
      "Two sources, the organizer and the person who saw her leave",
      "Three, because you heard it from three coworkers",
      "None, because you didn't hear it from Mona herself"
    ],
    "answer": 0,
    "explanation": "Leaving early is an independent observation, but it isn't a statement that she withdrew. The two coworkers who mentioned the withdrawal heard it from the same person."
  },
  {
    "id": "beh_l3_07",
    "topic": "confounding",
    "difficulty": 3,
    "evidence": "Employees who take more leave get lower performance ratings. The manager thinks the leave is the cause. It turns out some employees are going through hard family situations.",
    "question": "Which explanation makes the family situation a shared cause of both?",
    "options": [
      "The situation increased the need for leave and affected their focus at work",
      "The leave cut their training hours, so the rating dropped",
      "The low rating pushed some employees to ask for leave",
      "The manager takes off points for every day of leave"
    ],
    "answer": 0,
    "explanation": "A shared cause has to explain both the leave and the rating. The other choices suggest that one of them affected the other directly or through training."
  },
  {
    "id": "beh_l3_08",
    "topic": "small-sample",
    "difficulty": 3,
    "evidence": "A shop owner tried a new price for two days. Buyers went up on a day with a match near the shop and went down the next day. He wants to know the price's effect on ordinary days.",
    "question": "Which test separates the effect of the price from the effect of the match?",
    "options": [
      "Switch between the two prices at random across similar ordinary days and compare buyers",
      "Compare match days at the new price with ordinary days at the old price",
      "Try the new price for a whole month and compare it with the match day alone",
      "Compare the average of the two days with two other days that had matches"
    ],
    "answer": 0,
    "explanation": "When both prices are tried on similar ordinary days, a match is no longer tied to one price. Repeating the test also reduces the effect of one unusual day."
  },
  {
    "id": "beh_l3_09",
    "topic": "base-rate",
    "difficulty": 3,
    "evidence": "A manager has 70 employees from one university, and 7 of them are top performers. From all other universities there are 30 employees, and 6 of them are top performers.",
    "question": "Within this company, which group has the higher share of top performers?",
    "options": [
      "The other universities, 20% against 10%",
      "The first university, 7 top performers against 6",
      "The shares are about equal because the gap is one person",
      "The first university, because it makes up 70% of the staff"
    ],
    "answer": 0,
    "explanation": "7 out of 70 is 10%, and 6 out of 30 is 20%. A gap inside one company isn't enough to judge the quality of the universities."
  },
  {
    "id": "beh_l3_10",
    "topic": "surprise-change",
    "difficulty": 3,
    "evidence": "Mahmoud came to 9 of the last 10 meetings. When the time changed, he sent apologies for the first meeting because it clashed with his work. It isn't known whether the clash will happen again.",
    "question": "Which piece of information would help you most to forecast whether he comes next week?",
    "options": [
      "Does he have the same clash at the new time next week?",
      "Did he come to the first meeting last year at the old time?",
      "How many coworkers came to the first meeting after the change?",
      "Who suggested changing the time, and why?"
    ],
    "answer": 0,
    "explanation": "The reason for his apology is known, but whether it continues is not. Knowing Mahmoud's schedule next week matters more than assuming the absence will repeat."
  },
  {
    "id": "beh_l3_11",
    "topic": "alternatives",
    "difficulty": 3,
    "evidence": "A show hosted successful business owners who left their jobs early. The host concluded that people who leave their jobs early have a better chance of success.",
    "question": "Which comparison tests his claim without leaving out the businesses that failed?",
    "options": [
      "Compare the success rate of those who left and those who stayed in their jobs, with similar businesses and the same follow-up time",
      "Compare the number of successful people who left their jobs with the successful people who stayed only",
      "Work out the share of guests on the show who left their jobs",
      "Compare the guests' profits before and after leaving their jobs"
    ],
    "answer": 0,
    "explanation": "We need the number who succeeded out of everyone in each group, including those who failed. Even if the rates differ, other factors may have shaped both the decision and the success."
  },
  {
    "id": "beh_l3_12",
    "topic": "independent-evidence",
    "difficulty": 3,
    "evidence": "Two reports on how happy the audience was with a concert used the same online survey. A third team picked a separate random sample of the audience and asked them on the way out.",
    "question": "How many sets of data were collected separately?",
    "options": [
      "Two sets, the survey and the exit interviews",
      "Three sets, one for each report and team",
      "One set, because everyone was at the same concert",
      "One set, because the online survey was optional"
    ],
    "answer": 0,
    "explanation": "Analyzing the same answers twice adds no new answers. The exit interviews collected separate data, even though the question was about the same concert."
  }
];
