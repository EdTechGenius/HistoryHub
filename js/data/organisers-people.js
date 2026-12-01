/*
  Famous people cards (mainly for Years 1–3).
  These use the same layout as organisers but with fewer sections.
*/
Object.assign(HH.organisers, {

  'florence-nightingale': {
    question: { l: 'Why do we remember Florence Nightingale?', u: 'How did Florence Nightingale change nursing?' },
    big: {
      l: [
        'Florence Nightingale was born in 1820 in Italy and grew up in England.',
        'In 1854 she went to look after soldiers in the Crimean War.',
        'The hospital was very dirty. She made it clean, and fewer soldiers died.',
        'She walked around at night with a lamp to check on the soldiers, so she was called "the Lady with the Lamp".',
        'She started a school to train nurses.'
      ],
      u: [
        'Florence Nightingale came from a rich family, who did not want her to become a nurse, which was not seen as a respectable job.',
        'In 1854 she led a team of nurses to the army hospital at Scutari (in today’s Istanbul) during the Crimean War.',
        'She improved cleanliness, food and care. She also collected data and used diagrams to persuade the government to improve army hospitals.',
        'In 1860 she opened a school for nurses at St Thomas’ Hospital in London, which helped make nursing a respected profession.'
      ]
    },
    moments: [
      ['1820', 'Florence is born in Florence, Italy, and is named after the city.', 1],
      ['1854', 'She travels to the Crimean War to care for soldiers.', 1],
      ['1858', 'She shows her findings using clever diagrams.', 0],
      ['1860', 'She opens a nursing school in London.', 1],
      ['1910', 'She dies, aged 90.', 1]
    ],
    legacy: {
      l: [
        'Nurses are trained in schools, as she wanted.',
        'International Nurses Day is on 12 May, her birthday.'
      ],
      u: [
        'Modern nursing training began with her school.',
        'She was one of the first people to use diagrams of data to change government decisions.',
        'International Nurses Day is held on her birthday, 12 May.'
      ]
    },
    think: {
      l: ['Why was it important to keep the hospital clean?', 'How are hospitals today different from Florence’s hospital?'],
      u: ['Why is Florence Nightingale more famous than Mary Seacole? Is that fair? (significance, interpretations)', 'How did data help her change things? (cause and consequence)']
    },
    myths: ['Florence did not work alone. Many nurses and doctors worked with her.'],
    curriculum: 'KS1: the lives of significant individuals in the past (e.g. Florence Nightingale and Mary Seacole).'
  },

  'mary-seacole': {
    question: { l: 'Why do we remember Mary Seacole?', u: 'What does Mary Seacole’s story tell us about who gets remembered?' },
    big: {
      l: [
        'Mary Seacole was born in 1805 in Jamaica, in the Caribbean.',
        'Her mother taught her how to use herbs to make people feel better.',
        'When the Crimean War began, she wanted to help the soldiers.',
        'She paid for her own journey and opened a place called the British Hotel, where soldiers could get food, medicine and care.',
        'She was brave and kind, and she wrote a book about her life.'
      ],
      u: [
        'Mary Seacole was born in Kingston, Jamaica. She learned traditional Caribbean and African medicine from her mother.',
        'She travelled widely, nursing people with cholera and yellow fever.',
        'Her offer to join Florence Nightingale’s nurses was turned down, so she travelled to the Crimea at her own expense in 1855.',
        'Near the battlefield she ran the British Hotel and treated wounded soldiers, sometimes under fire.',
        'Her autobiography, Wonderful Adventures of Mrs Seacole in Many Lands (1857), was a bestseller. She was then largely forgotten until the late 1900s.'
      ]
    },
    moments: [
      ['1805', 'Mary is born in Kingston, Jamaica.', 1],
      ['1850s', 'She nurses people with cholera in Jamaica and Panama.', 0],
      ['1855', 'She travels to the Crimean War and opens the British Hotel.', 1],
      ['1857', 'She writes a book about her life.', 1],
      ['1881', 'She dies in London.', 0],
      ['2016', 'A statue of her is put up outside St Thomas’ Hospital in London.', 1]
    ],
    legacy: {
      l: [
        'There is a statue of Mary Seacole in London.',
        'She is remembered as a brave and caring nurse.'
      ],
      u: [
        'In 2004 she was voted the greatest Black Briton in a public poll.',
        'Her story is now taught in schools, after being forgotten for many years.'
      ]
    },
    think: {
      l: ['What was the same and what was different about Mary Seacole and Florence Nightingale?', 'Why do you think Mary wanted to help?'],
      u: ['Why was Mary Seacole forgotten for so long? (interpretations)', 'What obstacles did she face, and how did she overcome them? (cause and consequence)']
    },
    myths: ['Mary Seacole was not a trained nurse in the modern sense; nursing training did not exist yet. She was a skilled healer and businesswoman.'],
    curriculum: 'KS1: the lives of significant individuals in the past (e.g. Florence Nightingale and Mary Seacole).'
  },

  'yuri-gagarin': {
    question: { l: 'Who was the first person in space?', u: 'Why was Yuri Gagarin’s flight so important?' },
    big: {
      l: [
        'Yuri Gagarin was born in 1934 in a village in Russia.',
        'He trained to be a pilot.',
        'On 12 April 1961 he flew into space in a spacecraft called Vostok 1.',
        'He went once around the Earth, which took about 1 hour 48 minutes.',
        'He became famous all over the world.'
      ],
      u: [
        'Gagarin grew up on a collective farm during the Second World War, then trained as a metalworker and a pilot.',
        'He was chosen from thousands of pilots for the Soviet space programme, partly because he was calm, clever and short enough to fit in the capsule.',
        'On 12 April 1961 he orbited the Earth once in Vostok 1, then ejected and landed by parachute.',
        'His flight was a huge success for the Soviet Union in the space race with the USA.'
      ]
    },
    moments: [
      ['1934', 'Yuri is born in a village in western Russia.', 1],
      ['1960', 'He is chosen to train as a cosmonaut.', 0],
      ['12 April 1961', 'He becomes the first person in space.', 1],
      ['1968', 'He dies in a plane crash during a training flight.', 0]
    ],
    legacy: {
      l: [
        '12 April is celebrated as the International Day of Human Space Flight.',
        'There are statues of Yuri Gagarin around the world, including in London.'
      ],
      u: [
        'His flight proved that humans could survive in space.',
        'The United Nations made 12 April the International Day of Human Space Flight.'
      ]
    },
    think: {
      l: ['How do you think Yuri felt when the rocket took off?', 'What would you like to see from space?'],
      u: ['Which was more significant: the first person in space or the first person on the Moon? (significance)']
    },
    myths: ['Gagarin did not land inside his capsule. He ejected and landed separately by parachute.'],
    curriculum: 'KS1: significant individuals; Year 1 "Explore Earth and space".'
  },

  'valentina-tereshkova': {
    question: { l: 'Who was the first woman in space?', u: 'Why was Valentina Tereshkova’s flight important?' },
    big: {
      l: [
        'Valentina Tereshkova was born in 1937 in Russia.',
        'She worked in a factory making cloth, and loved parachute jumping.',
        'In 1963 she became the first woman to travel into space.',
        'She went around the Earth 48 times in almost three days!'
      ],
      u: [
        'Tereshkova was chosen from hundreds of applicants, partly because of her parachuting skill. Cosmonauts had to parachute from their capsules.',
        'On 16 June 1963 she flew Vostok 6, orbiting the Earth 48 times in almost three days, longer than all the American astronauts up to then combined.',
        'She showed that women could do the same demanding work in space as men.',
        'It was 19 years before another woman flew into space.'
      ]
    },
    moments: [
      ['1937', 'Valentina is born in a village in Russia.', 1],
      ['1962', 'She is chosen to train as a cosmonaut.', 0],
      ['16 June 1963', 'She becomes the first woman in space.', 1],
      ['1982', 'The second woman goes into space.', 0]
    ],
    legacy: {
      l: ['She showed that women can be space explorers.', 'Many women have since travelled into space.'],
      u: ['She is still the only woman to have flown into space alone.', 'Her flight inspired women in science and engineering.']
    },
    think: {
      l: ['Why do you think it was important for a woman to go into space?'],
      u: ['Why do you think it took 19 years for another woman to go to space? (cause and consequence)']
    },
    myths: ['She was not a trained pilot when she was chosen; her parachuting skills were the key.'],
    curriculum: 'KS1: significant individuals; Year 1 "Explore Earth and space".'
  },

  'neil-armstrong': {
    question: { l: 'Who was the first person to walk on the Moon?', u: 'How did Neil Armstrong and the Apollo 11 team reach the Moon?' },
    big: {
      l: [
        'Neil Armstrong was born in 1930 in the USA.',
        'He loved planes and learned to fly before he could drive a car.',
        'In 1969 he flew to the Moon in Apollo 11 with Buzz Aldrin and Michael Collins.',
        'He was the first person to walk on the Moon.',
        'He said, "That’s one small step for a man, one giant leap for mankind."'
      ],
      u: [
        'Armstrong was a navy pilot and test pilot before becoming an astronaut.',
        'Apollo 11 launched on 16 July 1969. Michael Collins stayed in orbit while Armstrong and Aldrin landed the lunar module, Eagle.',
        'During landing, Armstrong steered past a field of boulders with only seconds of fuel to spare.',
        'About 600 million people watched on TV as he stepped onto the Moon on 20 July 1969 (21 July in Europe).',
        'The mission depended on around 400,000 people who worked on the Apollo programme.'
      ]
    },
    moments: [
      ['1930', 'Neil is born in Ohio, USA.', 1],
      ['1962', 'He becomes an astronaut.', 0],
      ['20 July 1969', 'He becomes the first person to walk on the Moon.', 1],
      ['2012', 'He dies, aged 82.', 0]
    ],
    legacy: {
      l: ['His footprints are still on the Moon, because there is no wind there.', 'Twelve people have walked on the Moon so far.'],
      u: ['The Moon landing is one of the most-watched events in history.', 'Moon rocks brought back by Apollo are still teaching scientists about the Moon and Earth.']
    },
    think: {
      l: ['What do you think Neil saw when he looked back at the Earth?', 'Why do you think his footprints are still there?'],
      u: ['Was the Moon landing the achievement of one man or of a team? (significance)']
    },
    myths: ['The Moon landing was real. Evidence includes Moon rocks and mirrors left on the Moon that scientists still use.'],
    curriculum: 'KS1: significant individuals and events beyond living memory (the first Moon landing).'
  }
});
