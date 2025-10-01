public class SentenceStats {
    public static void main(String[] args) {
        // Example input sentence (ends with a period)
        String sentence = "This is an example sentence.";

        // Counters
        int charCount = 0;
        int wordCount = 1;  // start with 1, because last word not followed by space
        int vowelCount = 0;

        // Process each character
        for (int i = 0; i < sentence.length(); i++) {
            char ch = sentence.charAt(i);
            charCount++; // count every character

            // Count spaces to determine words
            if (ch == ' ') {
                wordCount++;
            }

            // Count vowels (case-insensitive)
            if ("aeiouAEIOU".indexOf(ch) != -1) {
                vowelCount++;
            }
        }

        // Output results
        System.out.println("Length of sentence (characters): " + charCount);
        System.out.println("Number of words: " + wordCount);
        System.out.println("Number of vowels: " + vowelCount);
    }
}
