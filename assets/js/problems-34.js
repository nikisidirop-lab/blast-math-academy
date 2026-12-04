/* BLAST Math Academy — Grades 3 & 4 problem bank.
   Original Kangaroo-style questions, 10 per point tier. */
window.PROBLEMS_34 = {
  3: [
    {
      id: 'g34-3-1', skill: 'Digits', sketch: 'digit1',
      prompt: 'How many times does the digit 1 appear when you write all the numbers from 1 to 20?',
      choices: ['10', '11', '12', '13'],
      answer: 2,
      hint: 'Remember that 11 contains the digit 1 twice.',
      why: 'Count them: 1, 10, 11 (twice), 12, 13, 14, 15, 16, 17, 18, 19. That is 1 + 1 + 2 + 8 = 12 times.'
    },
    {
      id: 'g34-3-2', skill: 'Fractions', sketch: 'pizza',
      prompt: 'A pizza is cut into 8 equal slices. Tom eats 3 slices. What fraction of the pizza is left?',
      choices: ['3/8', '5/8', '1/2', '3/5'],
      answer: 1,
      hint: 'How many slices are still on the plate?',
      why: '8 − 3 = 5 slices are left out of 8 equal slices, so 5/8 of the pizza is left.'
    },
    {
      id: 'g34-3-3', skill: 'Perimeter', sketch: 'perimeter',
      prompt: 'A rectangle is 6 cm long and 4 cm wide. What is its perimeter?',
      choices: ['10 cm', '20 cm', '24 cm', '28 cm'],
      answer: 1,
      hint: 'Walk all the way around the edge: 6 + 4 + 6 + 4.',
      why: 'The perimeter is 6 + 4 + 6 + 4 = 20 cm.'
    },
    {
      id: 'g34-3-4', skill: 'Multiplication', sketch: 'chocolate',
      prompt: 'The chocolate bar has 7 rows with 8 squares in each row. How many squares are there?',
      choices: ['48', '54', '56', '64'],
      answer: 2,
      hint: '7 × 8 — think of 7 × 8 as 5 × 8 plus 2 × 8.',
      why: '7 × 8 = 56, so the bar has 56 squares.'
    },
    {
      id: 'g34-3-5', skill: 'Money', sketch: 'change',
      prompt: 'A book costs 38 crowns. You pay with a 50-crown note. How much change do you get?',
      choices: ['8 crowns', '12 crowns', '18 crowns', '22 crowns'],
      answer: 1,
      hint: 'Count up from 38 to 50.',
      why: '50 − 38 = 12, so you get 12 crowns back.'
    },
    {
      id: 'g34-3-6', skill: 'Place value', sketch: 'placevalue',
      prompt: 'I have 3 hundreds, 5 tens and 7 ones. What number am I?',
      choices: ['3057', '357', '375', '753'],
      answer: 1,
      hint: 'Put the digits in order: hundreds, tens, ones.',
      why: '3 hundreds and 5 tens and 7 ones make 357.'
    },
    {
      id: 'g34-3-7', skill: 'Symmetry', sketch: 'lettersym',
      prompt: 'Which capital letter has a line of symmetry?',
      choices: ['A', 'F', 'P', 'R'],
      answer: 0,
      hint: 'Imagine folding each letter down the middle.',
      why: 'A folded down its middle matches itself. F, P and R do not.'
    },
    {
      id: 'g34-3-8', skill: 'Fractions', sketch: 'fractions',
      prompt: 'Which is greater: 1/2 of 10 or 1/3 of 12?',
      choices: ['1/2 of 10', '1/3 of 12', 'They are equal', 'You cannot tell'],
      answer: 0,
      hint: 'Work out each amount, then compare the two numbers.',
      why: '1/2 of 10 is 5. 1/3 of 12 is 4. So 1/2 of 10 is greater.'
    },
    {
      id: 'g34-3-9', skill: 'Time', sketch: 'minutes',
      prompt: 'The clock shows 2:15. How many minutes are there until 3:00?',
      choices: ['35', '45', '55', '75'],
      answer: 1,
      hint: 'From 2:15 to 2:30 is 15 minutes. Then to 3:00 is another 30.',
      why: '2:15 to 2:30 is 15 minutes, and 2:30 to 3:00 is 30 minutes. 15 + 30 = 45 minutes.'
    },
    {
      id: 'g34-3-10', skill: 'Patterns', sketch: 'doubling',
      prompt: 'The machine doubles every number. What comes out at the end? 3 → 6 → 12 → 24 → ?',
      choices: ['30', '36', '48', '60'],
      answer: 2,
      hint: 'Double 24.',
      why: 'Each number is doubled, so 24 × 2 = 48.'
    }
  ],
  4: [
    {
      id: 'g34-4-1', skill: 'Patterns', sketch: 'pins',
      prompt: 'Linda uses 8 pins to hang 3 photos in a row. How many pins does she need for 7 photos in a row?',
      choices: ['14', '16', '18', '22'],
      answer: 1,
      hint: 'The two end photos need 2 pins each. The photos in between share pins.',
      why: 'Each photo needs 2 pins, but neighbours share 1. For 7 photos: 7 × 2 + 2 = 16 pins.'
    },
    {
      id: 'g34-4-2', skill: 'Logic', sketch: 'farm',
      prompt: 'There are 20 animals in a field: rabbits and chickens. Together they have 56 legs. How many rabbits are there?',
      choices: ['6', '8', '10', '12'],
      answer: 1,
      hint: 'If all 20 were chickens there would be 40 legs. Each rabbit adds 2 legs.',
      why: 'All chickens would give 40 legs. We need 56 − 40 = 16 more legs, and each rabbit adds 2, so there are 8 rabbits.'
    },
    {
      id: 'g34-4-3', skill: 'Number riddle', sketch: 'riddle463',
      prompt: 'I am a 3-digit number. My hundreds digit is 4. My tens digit is 2 more than my hundreds digit. My ones digit is half my tens digit. What number am I?',
      choices: ['463', '486', '462', '483'],
      answer: 0,
      hint: 'Tens digit: 4 + 2 = 6. Ones digit: half of 6.',
      why: 'Hundreds = 4. Tens = 4 + 2 = 6. Ones = 6 ÷ 2 = 3. The number is 463.'
    },
    {
      id: 'g34-4-4', skill: 'Adding', sketch: 'sum10',
      prompt: 'What is 1 + 2 + 3 + … + 10?',
      choices: ['45', '50', '55', '66'],
      answer: 2,
      hint: 'Pair the numbers from the outside in: 1 + 10, 2 + 9, 3 + 8…',
      why: 'There are 5 pairs that each make 11: (1+10), (2+9), (3+8), (4+7), (5+6). 5 × 11 = 55.'
    },
    {
      id: 'g34-4-5', skill: 'Graphs', sketch: 'barchart',
      prompt: 'The chart shows how many books each child read. How many more books did Mia read than Leo?',
      choices: ['2', '3', '4', '7'],
      answer: 1,
      hint: 'Find Mia’s bar and Leo’s bar, then subtract.',
      why: 'Mia read 7 books and Leo read 4. 7 − 4 = 3 more books.'
    },
    {
      id: 'g34-4-6', skill: 'Fractions', sketch: 'marbles',
      prompt: 'There are 27 marbles in a jar. Two thirds of them are blue. How many blue marbles are there?',
      choices: ['9', '15', '18', '24'],
      answer: 2,
      hint: 'First divide 27 into 3 equal groups.',
      why: '27 ÷ 3 = 9, so one third is 9. Two thirds is 2 × 9 = 18 blue marbles.'
    },
    {
      id: 'g34-4-7', skill: 'Calendar', sketch: 'calendar',
      prompt: 'The 1st of May is a Monday. What date is the third Friday of May?',
      choices: ['12', '19', '20', '26'],
      answer: 1,
      hint: 'Write out the Fridays: 5, 12, …',
      why: 'The Fridays in May are the 5th, 12th, 19th and 26th. The third Friday is the 19th.'
    },
    {
      id: 'g34-4-8', skill: 'Area', sketch: 'lshape',
      prompt: 'Every small square is 1 cm². What is the area of this L-shape?',
      choices: ['8 cm²', '9 cm²', '10 cm²', '12 cm²'],
      answer: 2,
      hint: 'Count the full 4-by-3 rectangle, then remove the missing corner.',
      why: 'The full rectangle would be 4 × 3 = 12 squares. The missing corner takes 2 squares, so the area is 10 cm².'
    },
    {
      id: 'g34-4-9', skill: 'Ages', sketch: 'dadage',
      prompt: 'Dad is 36 and Sam is 9. In how many years will Dad be exactly twice as old as Sam?',
      choices: ['9', '18', '27', '36'],
      answer: 1,
      hint: 'In 18 years, how old will each of them be?',
      why: 'In 18 years Sam is 27 and Dad is 54, and 54 = 2 × 27. So after 18 years.'
    },
    {
      id: 'g34-4-10', skill: 'Patterns', sketch: 'seq',
      prompt: 'What number comes next? 2, 5, 9, 14, 20, …',
      choices: ['25', '26', '27', '28'],
      answer: 2,
      hint: 'Look at the gaps: 3, 4, 5, 6…',
      why: 'The gaps grow by 1 each time: +3, +4, +5, +6, then +7. 20 + 7 = 27.'
    }
  ],
  5: [
    {
      id: 'g34-5-1', skill: 'Shapes', sketch: 'squares4x4',
      prompt: 'How many squares of any size are in a 4-by-4 grid?',
      choices: ['16', '20', '26', '30'],
      answer: 3,
      hint: 'Count 1×1, then 2×2, then 3×3, then 4×4 squares separately.',
      why: '1×1: 16, 2×2: 9, 3×3: 4, 4×4: 1. Total 16 + 9 + 4 + 1 = 30 squares.'
    },
    {
      id: 'g34-5-2', skill: 'Logic', sketch: 'handshakes',
      prompt: 'Five friends each shake hands once with every other friend. How many handshakes happen altogether?',
      choices: ['10', '15', '20', '25'],
      answer: 0,
      hint: 'Each of the 5 children shakes 4 hands, but each handshake is shared by 2 children.',
      why: '5 × 4 = 20 handshake-ends, but each handshake is counted twice. 20 ÷ 2 = 10 handshakes.'
    },
    {
      id: 'g34-5-3', skill: 'Digits', sketch: 'digits100',
      prompt: 'A book has 100 pages, numbered 1 to 100. How many digits are printed for the page numbers?',
      choices: ['189', '192', '195', '200'],
      answer: 1,
      hint: 'Pages 1–9 use 1 digit, 10–99 use 2, and 100 uses 3.',
      why: '1–9: 9 digits. 10–99: 90 pages × 2 = 180 digits. 100: 3 digits. 9 + 180 + 3 = 192 digits.'
    },
    {
      id: 'g34-5-4', skill: 'Money', sketch: 'coins13',
      prompt: 'You have 1, 2 and 5 crown coins. What is the smallest number of coins that make exactly 13 crowns?',
      choices: ['3', '4', '5', '6'],
      answer: 1,
      hint: 'Use as many 5s as you can, then make the rest.',
      why: '5 + 5 + 2 + 1 = 13, which uses 4 coins. You cannot do it with 3 coins because the largest 3 coins total 15 and no 3 coins make exactly 13.'
    },
    {
      id: 'g34-5-5', skill: 'Geometry', sketch: 'cakecuts',
      prompt: 'With 3 straight cuts through a round flat cake, what is the greatest number of pieces you can make?',
      choices: ['6', '7', '8', '9'],
      answer: 1,
      hint: 'Make each new cut cross all the cuts before it.',
      why: 'Cut 1 makes 2 pieces. Cut 2, crossing it, makes 4. Cut 3, crossing both earlier cuts, adds 3 pieces, giving 7 pieces.'
    },
    {
      id: 'g34-5-6', skill: 'Time', sketch: 'clockoverlap',
      prompt: 'How many times in 12 hours do the hour hand and the minute hand point in exactly the same direction?',
      choices: ['10', '11', '12', '13'],
      answer: 1,
      hint: 'They overlap a little later than every hour — and one overlap is “shared” at 12 o’clock.',
      why: 'The hands overlap 11 times in 12 hours (at about 1:05, 2:10, … 10:55 and 12:00). The 11 intervals are equal, so the answer is 11.'
    },
    {
      id: 'g34-5-7', skill: 'Patterns', sketch: 'fib',
      prompt: 'What comes next? 1, 1, 2, 3, 5, 8, …',
      choices: ['11', '12', '13', '16'],
      answer: 2,
      hint: 'Each number is the sum of the two before it.',
      why: '5 + 8 = 13, so the next number is 13.'
    },
    {
      id: 'g34-5-8', skill: 'Perimeter', sketch: 'perimeter12',
      prompt: 'A rectangle is made from 12 unit squares with whole-number sides. Which perimeter is impossible?',
      choices: ['14', '16', '20', '26'],
      answer: 2,
      hint: 'The possible rectangles are 1×12, 2×6 and 3×4.',
      why: 'The possible rectangles are 1×12 (perimeter 26), 2×6 (perimeter 16) and 3×4 (perimeter 14). A perimeter of 20 is impossible.'
    },
    {
      id: 'g34-5-9', skill: 'Logic', sketch: 'labels',
      prompt: 'Three boxes are labelled “Apples”, “Oranges” and “Apples & Oranges”. Every label is wrong. You may take one fruit from one box. Which box should you choose from to know what is in every box?',
      choices: ['The box labelled “Apples”', 'The box labelled “Oranges”', 'The box labelled “Apples & Oranges”', 'Any box works'],
      answer: 2,
      hint: 'The mixed label is definitely wrong, so that box is not mixed.',
      why: 'The “Apples & Oranges” box is not mixed, so the fruit you pull out tells you what it really holds. Then the other two labels can be corrected by elimination.'
    },
    {
      id: 'g34-5-10', skill: 'Logic', sketch: 'weigh9',
      prompt: 'You have 9 coins that look identical. One is heavier. Using a balance scale, what is the fewest weighings needed to be sure which coin it is?',
      choices: ['1', '2', '3', '4'],
      answer: 1,
      hint: 'Split the coins into three groups of three.',
      why: 'Weigh 3 coins against 3 coins. That finds the heavier group (or the untouched group). Then weigh 1 coin against 1 coin from that group. Two weighings are enough.'
    }
  ],
  super: [
    {
      id: 'g34-super-1', skill: 'Super Challenge', sketch: 'pegs',
      prompt: 'Emil hangs towels on a line. The first way uses 2 pegs for every towel. When pegs run short he shares one peg between neighbouring towels instead, as in figure 2. Altogether he hung 35 towels and used 58 pegs. How many towels did he hang the first way?',
      choices: ['12', '13', '21', '22', '23'],
      answer: 3,
      hint: 'Call the towels hung the first way x and the others y. Then x + y = 35. A row of y towels hung together needs only y + 1 pegs.',
      why: 'x + y = 35 and 2x + (y + 1) = 58, so 2x + y = 57. Take away x + y = 35 and you get x = 22. Check: 22 towels × 2 pegs = 44 pegs, 13 towels in one row need 14 pegs, and 44 + 14 = 58. So he hung 22 towels the first way.'
    }
  ]
};
