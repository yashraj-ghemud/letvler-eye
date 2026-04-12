export const worldFacts = [
  "The human eye can distinguish about ten million different colors.",
  "A blink lasts approximately one hundred to four hundred milliseconds.",
  "The retina contains about one hundred and twenty million rod cells for night vision.",
  "Reading speed for the average adult is two hundred and thirty eight words per minute.",
  "The human eye processes visual information at a rate of ten million bits per second.",
  "Your eyes blink about fifteen to twenty times per minute.",
  "The cornea is the only living tissue in the human body that does not contain blood vessels.",
  "The human eye can focus on about fifty different objects per second.",
  "Your pupils can change size in response to light and emotion.",
  "The human eye weighs approximately seven point five grams.",
  "Vision accounts for about eighty percent of what we perceive.",
  "The human eye can detect a candle flame from one point six miles away.",
  "Your eyes are composed of over two million working parts.",
  "The human eye can distinguish between five hundred shades of gray.",
  "Your eyes begin to develop two weeks after conception.",
  "The human eye can see objects clearly at distances from six inches to infinity.",
  "Your eyes take about five hundred milliseconds to adapt to darkness.",
  "The human eye can detect movement at a rate of one thousandth of a second.",
  "Your eyes are always the same size from birth but your nose and ears continue to grow.",
  "The human eye can distinguish between ten thousand different colors.",
  "Your eyes use about sixty five percent of your brainpower.",
  "The human eye can see ultraviolet light but the lens filters it out.",
  "Your eyes are positioned five centimeters apart allowing depth perception.",
  "The human eye can focus on objects at different distances by changing the shape of the lens.",
  "Your eyes produce about five to ten ounces of basal tears each day.",
  "The human eye can detect a single photon of light under ideal conditions.",
  "Your eyes have a blind spot where the optic nerve connects to the retina.",
  "The human eye can see objects clearly in both bright and dim light.",
  "Your eyes take about twenty minutes to fully adapt to complete darkness.",
  "The human eye can distinguish between about ten million colors.",
  "Your eyes are protected by eyebrows eyelashes and tears.",
]

export const tokenizeSentence = (sentence: string): string[] => {
  return sentence.split(' ').filter(word => word.length > 0)
}

export const getRandomFact = (): string => {
  return worldFacts[Math.floor(Math.random() * worldFacts.length)]
}
