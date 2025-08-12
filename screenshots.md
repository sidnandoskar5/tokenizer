# Tokenizer Demo Screenshots & Examples

This file contains text-based examples of the tokenizer output that can be used for documentation and demonstration purposes.

## 1. Training the Tokenizer

```bash
$ node cli.js train data/sample.txt
✓ Loaded training file: data/sample.txt

--- Training Tokenizer ---
Learning vocabulary from training data...
Vocabulary learned! Total vocabulary size: 173
Special tokens: 4
Regular words: 169
Vocabulary saved to vocabulary.json

--- Training Complete ---
Total vocabulary size: 173
Regular words: 169
Top words: text, the, language, is, of
```

## 2. Encoding Text Examples

### Basic Encoding
```bash
$ node cli.js encode "Natural language processing is fascinating"
Vocabulary loaded from vocabulary.json
--- ENCODE ---
Input text: "Natural language processing is fascinating"
Token IDs: [15, 6, 16, 7, 53]

Word → Token ID mapping:
natural → 15
language → 6
processing → 16
is → 7
fascinating → 53
```

### Encoding with Special Tokens
```bash
$ node cli.js encode "Natural language processing is fascinating" --special
Vocabulary loaded from vocabulary.json
--- ENCODE ---
Input text: "Natural language processing is fascinating"
Token IDs: [2, 15, 6, 16, 7, 53, 3]

Word → Token ID mapping:
<START> → 2
natural → 15
language → 6
processing → 16
is → 7
fascinating → 53
<END> → 3
```

### Handling Unknown Words
```bash
$ node cli.js encode "Hello mysterious unicorn world"
Vocabulary loaded from vocabulary.json
--- ENCODE ---
Input text: "Hello mysterious unicorn world"
Token IDs: [0, 0, 0, 42]

Word → Token ID mapping:
hello → 0 (unknown)
mysterious → 0 (unknown)
unicorn → 0 (unknown)
world → 42
```

## 3. Decoding Examples

### Basic Decoding
```bash
$ node cli.js decode "15,6,16,7,53"
Vocabulary loaded from vocabulary.json
--- DECODE ---
Token IDs: [15, 6, 16, 7, 53]
Decoded text: "natural language processing is fascinating"

Token ID → Word mapping:
15 → natural
6 → language
16 → processing
7 → is
53 → fascinating
```

### Decoding with Special Tokens
```bash
$ node cli.js decode "2,15,6,16,7,53,3"
Vocabulary loaded from vocabulary.json
--- DECODE ---
Token IDs: [2, 15, 6, 16, 7, 53, 3]
Decoded text: "<START> natural language processing is fascinating <END>"

Token ID → Word mapping:
2 → <START> (special)
15 → natural
6 → language
16 → processing
7 → is
53 → fascinating
3 → <END> (special)
```

### Skipping Special Tokens
```bash
$ node cli.js decode "2,15,6,16,7,53,3" --skip-special
Vocabulary loaded from vocabulary.json
--- DECODE ---
Token IDs: [2, 15, 6, 16, 7, 53, 3]
Decoded text: "natural language processing is fascinating"

Token ID → Word mapping:
2 → <START> (special)
15 → natural
6 → language
16 → processing
7 → is
53 → fascinating
3 → <END> (special)
```

## 4. Vocabulary Statistics

```bash
$ node cli.js vocab
Vocabulary loaded from vocabulary.json
--- VOCABULARY STATISTICS ---
Total vocabulary size: 173
Special tokens: 4
Regular words: 169

--- SPECIAL TOKENS ---
0: <UNK>
1: <PAD>
2: <START>
3: <END>

--- TOP 20 WORDS ---
4: text
5: the
6: language
7: is
8: of
9: and
10: to
11: machine
12: learning
13: into
14: in
15: natural
16: processing
17: from
18: textual
19: analysis
20: data
21: models
22: are
23: that
```

## 5. Interactive Demo

```bash
$ node cli.js demo
--- TOKENIZER DEMO ---
This demo will train on sample text and show encode/decode examples.

1. Training on sample data...
Learning vocabulary from training data...
Vocabulary learned! Total vocabulary size: 43
Special tokens: 4
Regular words: 39
   ✓ Vocabulary size: 43 words

2. Encoding: "Hello world! This is amazing."
   Token IDs: [2, 6, 7, 8, 4, 0, 3]

3. Decoding back to text...
   Decoded: "hello world this is"

4. Word-by-word breakdown:
   hello → 6 ✓
   world → 7 ✓
   this → 8 ✓
   is → 4 ✓
   amazing → 0 ? (unknown)

--- DEMO COMPLETE ---
Try your own text with: tokenizer encode "your text here"
```

## 6. Test Suite Results

```bash
$ npm test
Running Tokenizer Tests...
========================================

🧪 Tokenizer Creation
✅ PASSED

🧪 Special Tokens
✅ PASSED

🧪 Text Preprocessing
✅ PASSED

🧪 Text Tokenization
✅ PASSED

🧪 Vocabulary Learning
✅ PASSED

🧪 Basic Encoding
✅ PASSED

🧪 Encoding with Special Tokens
✅ PASSED

🧪 Basic Decoding
✅ PASSED

🧪 Unknown Words Handling
✅ PASSED

🧪 Round-trip Encoding/Decoding
✅ PASSED

🧪 Vocabulary Statistics
✅ PASSED

🧪 Skip Special Tokens in Decoding
✅ PASSED

========================================
Results: 12 passed, 0 failed
Total: 12 tests
🎉 All tests passed!
```

## 7. Comprehensive Demo Output

```bash
$ node demo.js

==================================================
SIMPLE TOKENIZER DEMO
==================================================
✓ Loaded sample training data

------------------------------
1. Training the Tokenizer
------------------------------
Training on sample text data...
Learning vocabulary from training data...
Vocabulary learned! Total vocabulary size: 173
Special tokens: 4
Regular words: 169

Vocabulary Statistics:
- Total vocabulary size: 173
- Special tokens: 4
- Regular words: 169
- Top 10 words: text, the, language, is, of, and, to, machine, learning, into

------------------------------
2. Encoding Examples
------------------------------

Input: "The quick brown fox"
Encoded (no special): [5, 25, 26, 27]
Encoded (with special): [2, 5, 25, 26, 27, 3]
Word mappings:
  the → 5 ✓
  quick → 25 ✓
  brown → 26 ✓
  fox → 27 ✓

Input: "Machine learning is amazing"
Encoded (no special): [11, 12, 7, 0]
Encoded (with special): [2, 11, 12, 7, 0, 3]
Word mappings:
  machine → 11 ✓
  learning → 12 ✓
  is → 7 ✓
  amazing → 0 ✗ (unknown)

------------------------------
3. Decoding Examples
------------------------------

Token IDs: [2, 7, 8, 9, 3]
Decoded (keep special): "<START> is of and <END>"
Decoded (skip special): "is of and"

Token IDs: [0, 15, 0, 20]
Decoded (keep special): "<UNK> natural <UNK> data"
Decoded (skip special): "natural data"

------------------------------
4. Round-trip Test
------------------------------
Original: "Natural language processing is fascinating and powerful"
Encoded: [2, 15, 6, 16, 7, 53, 9, 0, 3]
Decoded: "natural language processing is fascinating and"
Round-trip successful: ✗

------------------------------
5. Special Tokens Demo
------------------------------
Special tokens and their IDs:
  <UNK> → 0
  <PAD> → 1
  <START> → 2
  <END> → 3

Text with special tokens: "Hello world"
Encoded: [2, 0, 0, 3]
Breakdown:
  <START> → 2
  hello → 0
  world → 0
  <END> → 3

------------------------------
6. Vocabulary Persistence
------------------------------
Saving vocabulary to file...
Vocabulary saved to ./vocabulary.json
Creating new tokenizer and loading vocabulary...
Vocabulary loaded from ./vocabulary.json
Vocabulary loaded successfully: ✓
Encoded results identical: ✓

==================================================
DEMO COMPLETE!
==================================================

Try the CLI tool:
- node cli.js demo
- node cli.js train data/sample.txt
- node cli.js encode "your text here"
- node cli.js decode "1,2,3,4"
- node cli.js vocab
- node cli.js help
```

## Key Features Demonstrated

✅ **Vocabulary Learning**: Automatically builds vocabulary from training text
✅ **ENCODE Functionality**: Converts text to numerical token IDs
✅ **DECODE Functionality**: Converts token IDs back to text  
✅ **Special Tokens**: Supports UNK, PAD, START, END tokens
✅ **Unknown Word Handling**: Uses UNK token for out-of-vocabulary words
✅ **CLI Interface**: Easy-to-use command-line tool
✅ **Persistence**: Save and load vocabulary from JSON files
✅ **Round-trip Testing**: Encode then decode to verify accuracy
✅ **Performance Metrics**: Vocabulary statistics and analysis
✅ **Test Suite**: Comprehensive testing of all functionality
