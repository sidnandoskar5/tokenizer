/**
 * Simple Tokenizer Class
 * A basic tokenizer that learns vocabulary from text and supports encode/decode operations
 */
class SimpleTokenizer {
    constructor() {
        // Initialize vocabulary maps
        this.wordToId = new Map(); // word -> token_id
        this.idToWord = new Map(); // token_id -> word
        this.vocabulary = [];
        this.nextId = 0;
        
        // Special tokens
        this.specialTokens = {
            '<UNK>': 0,    // Unknown token
            '<PAD>': 1,    // Padding token
            '<START>': 2,  // Start of sequence
            '<END>': 3     // End of sequence
        };
        
        // Initialize special tokens
        this.initializeSpecialTokens();
    }
    
    /**
     * Initialize special tokens in vocabulary
     */
    initializeSpecialTokens() {
        for (const [token, id] of Object.entries(this.specialTokens)) {
            this.wordToId.set(token, id);
            this.idToWord.set(id, token);
            this.vocabulary.push(token);
        }
        this.nextId = Object.keys(this.specialTokens).length;
    }
    
    /**
     * Preprocess text by cleaning and normalizing
     */
    preprocessText(text) {
        return text
            .toLowerCase()                    // Convert to lowercase
            .replace(/[^\w\s]/g, ' ')        // Replace punctuation with spaces
            .replace(/\s+/g, ' ')            // Replace multiple spaces with single space
            .trim();                         // Remove leading/trailing spaces
    }
    
    /**
     * Tokenize text into words
     */
    tokenizeText(text) {
        const processedText = this.preprocessText(text);
        return processedText.split(' ').filter(word => word.length > 0);
    }
    
    /**
     * Learn vocabulary from training text
     */
    learnVocabulary(trainingTexts) {
        console.log('Learning vocabulary from training data...');
        
        // Count word frequencies
        const wordFreq = new Map();
        
        // Process each training text
        for (const text of trainingTexts) {
            const words = this.tokenizeText(text);
            for (const word of words) {
                wordFreq.set(word, (wordFreq.get(word) || 0) + 1);
            }
        }
        
        // Sort words by frequency (most frequent first)
        const sortedWords = Array.from(wordFreq.entries())
            .sort((a, b) => b[1] - a[1])
            .map(([word, freq]) => word);
        
        // Add words to vocabulary (skip if already exists)
        for (const word of sortedWords) {
            if (!this.wordToId.has(word)) {
                this.wordToId.set(word, this.nextId);
                this.idToWord.set(this.nextId, word);
                this.vocabulary.push(word);
                this.nextId++;
            }
        }
        
        console.log(`Vocabulary learned! Total vocabulary size: ${this.vocabulary.length}`);
        console.log(`Special tokens: ${Object.keys(this.specialTokens).length}`);
        console.log(`Regular words: ${this.vocabulary.length - Object.keys(this.specialTokens).length}`);
    }
    
    /**
     * ENCODE: Convert text to token IDs
     */
    encode(text, addSpecialTokens = false) {
        const words = this.tokenizeText(text);
        const tokenIds = [];
        
        // Add start token if requested
        if (addSpecialTokens) {
            tokenIds.push(this.specialTokens['<START>']);
        }
        
        // Convert words to token IDs
        for (const word of words) {
            const tokenId = this.wordToId.get(word) || this.specialTokens['<UNK>'];
            tokenIds.push(tokenId);
        }
        
        // Add end token if requested
        if (addSpecialTokens) {
            tokenIds.push(this.specialTokens['<END>']);
        }
        
        return tokenIds;
    }
    
    /**
     * DECODE: Convert token IDs back to text
     */
    decode(tokenIds, skipSpecialTokens = false) {
        const words = [];
        
        for (const tokenId of tokenIds) {
            const word = this.idToWord.get(tokenId);
            
            if (word) {
                // Skip special tokens if requested
                if (skipSpecialTokens && Object.values(this.specialTokens).includes(tokenId)) {
                    continue;
                }
                words.push(word);
            } else {
                // Handle unknown token ID
                words.push('<UNK>');
            }
        }
        
        return words.join(' ');
    }
    
    /**
     * Get vocabulary statistics
     */
    getVocabStats() {
        return {
            totalSize: this.vocabulary.length,
            specialTokens: Object.keys(this.specialTokens).length,
            regularWords: this.vocabulary.length - Object.keys(this.specialTokens).length,
            mostFrequentWords: this.vocabulary.slice(Object.keys(this.specialTokens).length, Object.keys(this.specialTokens).length + 10)
        };
    }
    
    /**
     * Save vocabulary to JSON file
     */
    saveVocabulary(filename = 'vocabulary.json') {
        const fs = require('fs');
        const vocabData = {
            wordToId: Object.fromEntries(this.wordToId),
            idToWord: Object.fromEntries(this.idToWord),
            vocabulary: this.vocabulary,
            specialTokens: this.specialTokens,
            nextId: this.nextId
        };
        
        fs.writeFileSync(filename, JSON.stringify(vocabData, null, 2));
        console.log(`Vocabulary saved to ${filename}`);
    }
    
    /**
     * Load vocabulary from JSON file
     */
    loadVocabulary(filename = 'vocabulary.json') {
        const fs = require('fs');
        
        try {
            const vocabData = JSON.parse(fs.readFileSync(filename, 'utf8'));
            
            this.wordToId = new Map(Object.entries(vocabData.wordToId));
            this.idToWord = new Map(Object.entries(vocabData.idToWord).map(([k, v]) => [parseInt(k), v]));
            this.vocabulary = vocabData.vocabulary;
            this.specialTokens = vocabData.specialTokens;
            this.nextId = vocabData.nextId;
            
            console.log(`Vocabulary loaded from ${filename}`);
            return true;
        } catch (error) {
            console.error(`Failed to load vocabulary: ${error.message}`);
            return false;
        }
    }
}

module.exports = SimpleTokenizer;
