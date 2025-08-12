#!/usr/bin/env node

/**
 * CLI Tool for Simple Tokenizer
 * Command-line interface to interact with the tokenizer
 */

const SimpleTokenizer = require('./src/tokenizer');
const fs = require('fs');
const path = require('path');

class TokenizerCLI {
    constructor() {
        this.tokenizer = new SimpleTokenizer();
        this.commands = {
            'train': this.trainCommand.bind(this),
            'encode': this.encodeCommand.bind(this),
            'decode': this.decodeCommand.bind(this),
            'vocab': this.vocabCommand.bind(this),
            'demo': this.demoCommand.bind(this),
            'help': this.helpCommand.bind(this)
        };
    }

    /**
     * Train tokenizer on text files
     */
    async trainCommand(args) {
        const files = args.slice(1);
        
        if (files.length === 0) {
            console.log('Usage: tokenizer train <file1> [file2] ...');
            console.log('Example: tokenizer train data/sample.txt');
            return;
        }

        const trainingTexts = [];
        
        for (const file of files) {
            try {
                if (fs.existsSync(file)) {
                    const content = fs.readFileSync(file, 'utf8');
                    trainingTexts.push(content);
                    console.log(`✓ Loaded training file: ${file}`);
                } else {
                    console.log(`✗ File not found: ${file}`);
                }
            } catch (error) {
                console.log(`✗ Error reading ${file}: ${error.message}`);
            }
        }

        if (trainingTexts.length > 0) {
            console.log('\\n--- Training Tokenizer ---');
            this.tokenizer.learnVocabulary(trainingTexts);
            this.tokenizer.saveVocabulary();
            
            const stats = this.tokenizer.getVocabStats();
            console.log('\\n--- Training Complete ---');
            console.log(`Total vocabulary size: ${stats.totalSize}`);
            console.log(`Regular words: ${stats.regularWords}`);
            console.log(`Top words: ${stats.mostFrequentWords.slice(0, 5).join(', ')}`);
        } else {
            console.log('No valid training files found.');
        }
    }

    /**
     * Encode text to token IDs
     */
    async encodeCommand(args) {
        if (args.length < 2) {
            console.log('Usage: tokenizer encode "<text>" [--special]');
            console.log('Example: tokenizer encode "Hello world" --special');
            return;
        }

        // Try to load existing vocabulary
        if (!this.tokenizer.loadVocabulary()) {
            console.log('No trained vocabulary found. Please train the tokenizer first.');
            console.log('Run: tokenizer train <training_file>');
            return;
        }

        const text = args[1];
        const addSpecialTokens = args.includes('--special');
        
        console.log('--- ENCODE ---');
        console.log(`Input text: "${text}"`);
        
        const tokenIds = this.tokenizer.encode(text, addSpecialTokens);
        console.log(`Token IDs: [${tokenIds.join(', ')}]`);
        
        // Show word-to-ID mapping
        const words = this.tokenizer.tokenizeText(text);
        console.log('\\nWord → Token ID mapping:');
        if (addSpecialTokens) console.log('<START> → 2');
        
        for (const word of words) {
            const id = this.tokenizer.wordToId.get(word) || this.tokenizer.specialTokens['<UNK>'];
            const status = this.tokenizer.wordToId.has(word) ? '' : ' (unknown)';
            console.log(`${word} → ${id}${status}`);
        }
        
        if (addSpecialTokens) console.log('<END> → 3');
    }

    /**
     * Decode token IDs to text
     */
    async decodeCommand(args) {
        if (args.length < 2) {
            console.log('Usage: tokenizer decode "<token_ids>" [--skip-special]');
            console.log('Example: tokenizer decode "2,15,23,3" --skip-special');
            return;
        }

        // Try to load existing vocabulary
        if (!this.tokenizer.loadVocabulary()) {
            console.log('No trained vocabulary found. Please train the tokenizer first.');
            return;
        }

        try {
            const tokenIdsStr = args[1];
            const tokenIds = tokenIdsStr.split(',').map(id => parseInt(id.trim()));
            const skipSpecialTokens = args.includes('--skip-special');
            
            console.log('--- DECODE ---');
            console.log(`Token IDs: [${tokenIds.join(', ')}]`);
            
            const decodedText = this.tokenizer.decode(tokenIds, skipSpecialTokens);
            console.log(`Decoded text: "${decodedText}"`);
            
            // Show ID-to-word mapping
            console.log('\\nToken ID → Word mapping:');
            for (const id of tokenIds) {
                const word = this.tokenizer.idToWord.get(id) || '<UNK>';
                const isSpecial = Object.values(this.tokenizer.specialTokens).includes(id);
                const status = isSpecial ? ' (special)' : '';
                console.log(`${id} → ${word}${status}`);
            }
            
        } catch (error) {
            console.log(`Error parsing token IDs: ${error.message}`);
            console.log('Please provide comma-separated integers like: "1,2,3"');
        }
    }

    /**
     * Show vocabulary information
     */
    async vocabCommand(args) {
        // Try to load existing vocabulary
        if (!this.tokenizer.loadVocabulary()) {
            console.log('No trained vocabulary found. Please train the tokenizer first.');
            return;
        }

        const stats = this.tokenizer.getVocabStats();
        
        console.log('--- VOCABULARY STATISTICS ---');
        console.log(`Total vocabulary size: ${stats.totalSize}`);
        console.log(`Special tokens: ${stats.specialTokens}`);
        console.log(`Regular words: ${stats.regularWords}`);
        
        console.log('\\n--- SPECIAL TOKENS ---');
        for (const [token, id] of Object.entries(this.tokenizer.specialTokens)) {
            console.log(`${id}: ${token}`);
        }
        
        console.log('\\n--- TOP 20 WORDS ---');
        const topWords = stats.mostFrequentWords.slice(0, 20);
        for (let i = 0; i < topWords.length; i++) {
            const word = topWords[i];
            const id = this.tokenizer.wordToId.get(word);
            console.log(`${id}: ${word}`);
        }
    }

    /**
     * Run demo with sample data
     */
    async demoCommand(args) {
        console.log('--- TOKENIZER DEMO ---');
        console.log('This demo will train on sample text and show encode/decode examples.\\n');
        
        // Sample training data
        const sampleTexts = [
            "Hello world! This is a simple tokenizer demo.",
            "The quick brown fox jumps over the lazy dog.",
            "Natural language processing is fascinating.",
            "Machine learning and artificial intelligence are powerful tools.",
            "This tokenizer can encode and decode text efficiently.",
            "Hello again! The world is full of interesting text to process."
        ];
        
        console.log('1. Training on sample data...');
        this.tokenizer.learnVocabulary(sampleTexts);
        
        const stats = this.tokenizer.getVocabStats();
        console.log(`   ✓ Vocabulary size: ${stats.totalSize} words`);
        
        // Demo encode/decode
        const testText = "Hello world! This is amazing.";
        console.log(`\\n2. Encoding: "${testText}"`);
        
        const encoded = this.tokenizer.encode(testText, true);
        console.log(`   Token IDs: [${encoded.join(', ')}]`);
        
        console.log('\\n3. Decoding back to text...');
        const decoded = this.tokenizer.decode(encoded, true);
        console.log(`   Decoded: "${decoded}"`);
        
        console.log('\\n4. Word-by-word breakdown:');
        const words = this.tokenizer.tokenizeText(testText);
        for (const word of words) {
            const id = this.tokenizer.wordToId.get(word) || this.tokenizer.specialTokens['<UNK>'];
            const status = this.tokenizer.wordToId.has(word) ? '✓' : '? (unknown)';
            console.log(`   ${word} → ${id} ${status}`);
        }
        
        console.log('\\n--- DEMO COMPLETE ---');
        console.log('Try your own text with: tokenizer encode "your text here"');
    }

    /**
     * Show help information
     */
    async helpCommand(args) {
        console.log('Simple Tokenizer CLI Tool');
        console.log('========================');
        console.log('');
        console.log('Commands:');
        console.log('  train <file>...     Train tokenizer on text files');
        console.log('  encode "<text>"     Encode text to token IDs');
        console.log('         [--special]  Add start/end special tokens');
        console.log('  decode "<ids>"      Decode token IDs to text');
        console.log('         [--skip-special] Skip special tokens in output');
        console.log('  vocab               Show vocabulary statistics');
        console.log('  demo                Run interactive demo');
        console.log('  help                Show this help message');
        console.log('');
        console.log('Examples:');
        console.log('  tokenizer train data/sample.txt');
        console.log('  tokenizer encode "Hello world" --special');
        console.log('  tokenizer decode "2,15,23,3" --skip-special');
        console.log('  tokenizer vocab');
        console.log('  tokenizer demo');
    }

    /**
     * Main CLI entry point
     */
    async run() {
        const args = process.argv.slice(2);
        
        if (args.length === 0) {
            await this.helpCommand([]);
            return;
        }

        const command = args[0].toLowerCase();
        
        if (this.commands[command]) {
            try {
                await this.commands[command](args);
            } catch (error) {
                console.error(`Error executing command: ${error.message}`);
            }
        } else {
            console.log(`Unknown command: ${command}`);
            console.log('Run "tokenizer help" for available commands.');
        }
    }
}

// Run CLI if this file is executed directly
if (require.main === module) {
    const cli = new TokenizerCLI();
    cli.run().catch(console.error);
}

module.exports = TokenizerCLI;
