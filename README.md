# Simple JavaScript Tokenizer

A basic but comprehensive tokenizer implementation in JavaScript that learns vocabulary from text, supports ENCODE/DECODE operations, and handles special tokens. Perfect for understanding the fundamentals of text tokenization in NLP.

![Tokenizer Demo](https://img.shields.io/badge/Demo-Available-green) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow) ![CLI](https://img.shields.io/badge/CLI-Tool-blue)

## 📋 Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Usage](#usage)
  - [CLI Commands](#cli-commands)
  - [Programmatic Usage](#programmatic-usage)
- [Examples](#examples)
- [API Reference](#api-reference)
- [File Structure](#file-structure)
- [Testing](#testing)
- [Contributing](#contributing)

## ✨ Features

- **Vocabulary Learning**: Automatically builds vocabulary from training text
- **ENCODE/DECODE**: Convert text to token IDs and back to text
- **Special Tokens**: Support for `<UNK>`, `<PAD>`, `<START>`, `<END>` tokens
- **CLI Tool**: Command-line interface for easy interaction
- **Persistence**: Save and load vocabulary to/from JSON files
- **Frequency-based Ordering**: Sorts vocabulary by word frequency
- **Text Preprocessing**: Handles punctuation, case normalization
- **Round-trip Accuracy**: Faithful encoding and decoding
- **Performance Metrics**: Vocabulary statistics and analysis

## 🚀 Installation

### Prerequisites
- Node.js 12.0.0 or higher
- npm or yarn package manager

### Setup
1. Clone the repository:
```bash
git clone <your-repo-url>
cd tokenizer
```

2. Install dependencies (no external dependencies required):
```bash
npm install
```

3. Make CLI executable (optional):
```bash
chmod +x cli.js
```

## 🏃 Quick Start

### 1. Run the Demo
Get started quickly with the built-in demo:
```bash
npm run demo
# or
node demo.js
```

### 2. Train on Sample Data
Train the tokenizer using the provided sample data:
```bash
node cli.js train data/sample.txt
```

### 3. Encode Some Text
```bash
node cli.js encode "Hello world! This is amazing." --special
```

### 4. Decode Token IDs
```bash
node cli.js decode "2,15,23,45,3" --skip-special
```

## 📖 Usage

### CLI Commands

#### Train the Tokenizer
```bash
# Train on one file
node cli.js train data/sample.txt

# Train on multiple files
node cli.js train file1.txt file2.txt file3.txt
```

#### Encode Text
```bash
# Basic encoding
node cli.js encode "Hello world"

# With special tokens
node cli.js encode "Hello world" --special
```

#### Decode Token IDs
```bash
# Basic decoding
node cli.js decode "15,23,45"

# Skip special tokens in output
node cli.js decode "2,15,23,45,3" --skip-special
```

#### View Vocabulary
```bash
node cli.js vocab
```

#### Interactive Demo
```bash
node cli.js demo
```

#### Help
```bash
node cli.js help
```

### Programmatic Usage

```javascript
const SimpleTokenizer = require('./src/tokenizer');

// Create tokenizer instance
const tokenizer = new SimpleTokenizer();

// Train on text data
const trainingTexts = [
    "The quick brown fox jumps over the lazy dog.",
    "Natural language processing is fascinating.",
    "Machine learning enables computers to learn from data."
];

tokenizer.learnVocabulary(trainingTexts);

// Encode text
const text = "The quick fox";
const tokenIds = tokenizer.encode(text, true); // With special tokens
console.log('Encoded:', tokenIds); // [2, 4, 5, 6, 3]

// Decode back to text
const decodedText = tokenizer.decode(tokenIds, true); // Skip special tokens
console.log('Decoded:', decodedText); // "the quick fox"

// Save vocabulary
tokenizer.saveVocabulary('my_vocab.json');

// Load vocabulary later
const newTokenizer = new SimpleTokenizer();
newTokenizer.loadVocabulary('my_vocab.json');
```

## 💡 Examples

### Example 1: Basic Training and Encoding

```bash
# Train the tokenizer
$ node cli.js train data/sample.txt
Learning vocabulary from training data...
✓ Loaded training file: data/sample.txt
Vocabulary learned! Total vocabulary size: 89
Regular words: 85

# Encode some text
$ node cli.js encode "The quick brown fox" --special
--- ENCODE ---
Input text: "The quick brown fox"
Token IDs: [2, 4, 5, 6, 7, 3]

Word → Token ID mapping:
<START> → 2
the → 4
quick → 5
brown → 6
fox → 7
<END> → 3
```

### Example 2: Handling Unknown Words

```bash
$ node cli.js encode "The mysterious unicorn"
--- ENCODE ---
Input text: "The mysterious unicorn"
Token IDs: [4, 0, 0]

Word → Token ID mapping:
the → 4
mysterious → 0 (unknown)
unicorn → 0 (unknown)
```

### Example 3: Decoding Token IDs

```bash
$ node cli.js decode "2,4,5,6,7,3" --skip-special
--- DECODE ---
Token IDs: [2, 4, 5, 6, 7, 3]
Decoded text: "the quick brown fox"

Token ID → Word mapping:
2 → <START> (special)
4 → the
5 → quick
6 → brown
7 → fox
3 → <END> (special)
```

### Example 4: Vocabulary Statistics

```bash
$ node cli.js vocab
--- VOCABULARY STATISTICS ---
Total vocabulary size: 89
Special tokens: 4
Regular words: 85

--- SPECIAL TOKENS ---
0: <UNK>
1: <PAD>
2: <START>
3: <END>

--- TOP 20 WORDS ---
4: the
5: and
6: of
7: to
8: a
9: in
10: is
...
```

## 📚 API Reference

### SimpleTokenizer Class

#### Constructor
```javascript
new SimpleTokenizer()
```
Creates a new tokenizer instance with initialized special tokens.

#### Methods

##### `learnVocabulary(trainingTexts)`
- **Parameters**: `trainingTexts` (Array of strings) - Training text data
- **Description**: Builds vocabulary from training texts, sorted by frequency

##### `encode(text, addSpecialTokens = false)`
- **Parameters**: 
  - `text` (string) - Text to encode
  - `addSpecialTokens` (boolean) - Whether to add START/END tokens
- **Returns**: Array of token IDs
- **Description**: Converts text to numerical token IDs

##### `decode(tokenIds, skipSpecialTokens = false)`
- **Parameters**:
  - `tokenIds` (Array of numbers) - Token IDs to decode
  - `skipSpecialTokens` (boolean) - Whether to skip special tokens in output
- **Returns**: Decoded text string
- **Description**: Converts token IDs back to text

##### `saveVocabulary(filename = 'vocabulary.json')`
- **Parameters**: `filename` (string) - Output filename
- **Description**: Saves vocabulary to JSON file

##### `loadVocabulary(filename = 'vocabulary.json')`
- **Parameters**: `filename` (string) - Input filename
- **Returns**: Boolean indicating success
- **Description**: Loads vocabulary from JSON file

##### `getVocabStats()`
- **Returns**: Object with vocabulary statistics
- **Description**: Returns vocabulary size, special token count, etc.

### Special Tokens

| Token | ID | Purpose |
|-------|----|---------| 
| `<UNK>` | 0 | Unknown/Out-of-vocabulary words |
| `<PAD>` | 1 | Padding for sequence alignment |
| `<START>` | 2 | Beginning of sequence marker |
| `<END>` | 3 | End of sequence marker |

## 📁 File Structure

```
tokenizer/
├── src/
│   └── tokenizer.js          # Core tokenizer implementation
├── data/
│   └── sample.txt            # Sample training data
├── cli.js                    # Command-line interface
├── demo.js                   # Interactive demo script
├── test.js                   # Test suite
├── package.json              # Project configuration
└── README.md                 # This file
```

## 🧪 Testing

Run the test suite to verify functionality:

```bash
npm test
# or
node test.js
```

Example test output:
```
Running Tokenizer Tests...
========================================

🧪 Tokenizer Creation
✅ PASSED

🧪 Special Tokens
✅ PASSED

🧪 Text Preprocessing
✅ PASSED

...

========================================
Results: 12 passed, 0 failed
Total: 12 tests
🎉 All tests passed!
```

## 📊 Performance Characteristics

### Time Complexity
- **Vocabulary Learning**: O(n × m) where n = number of texts, m = average text length
- **Encoding**: O(k) where k = number of words in input text
- **Decoding**: O(j) where j = number of token IDs

### Space Complexity
- **Vocabulary Storage**: O(v) where v = vocabulary size
- **Token Mappings**: O(v) for bidirectional word ↔ ID mapping

### Typical Performance
- **Vocabulary Size**: 50-1000 words for small datasets
- **Encoding Speed**: ~1000 words/second on modern hardware
- **Memory Usage**: ~1MB for 1000-word vocabulary

## 🔄 Workflow Example

Here's a complete workflow from training to usage:

```bash
# 1. Start with training
node cli.js train data/sample.txt

# 2. Check vocabulary
node cli.js vocab

# 3. Test encoding
node cli.js encode "Natural language processing" --special

# 4. Test decoding
node cli.js decode "2,15,16,17,3" --skip-special

# 5. Run comprehensive demo
node cli.js demo
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎯 Educational Goals

This tokenizer demonstrates key concepts in NLP:

- **Text Preprocessing**: Normalization, cleaning, splitting
- **Vocabulary Management**: Frequency-based ordering, OOV handling
- **Tokenization**: Text-to-ID and ID-to-text conversion
- **Special Token Handling**: Sequence markers and padding
- **Persistence**: Serialization and deserialization of learned models

Perfect for students learning about:
- Natural Language Processing fundamentals
- Text preprocessing pipelines
- Vocabulary building strategies
- Token-based text representation
- Command-line tool development

## 📞 Support

If you encounter any issues or have questions:

1. Check the [examples](#examples) section
2. Run `node cli.js help` for command reference
3. Run `node demo.js` for interactive examples
4. Review the test cases in `test.js`

---

**Happy Tokenizing! 🚀**
