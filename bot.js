// Team Wellness AI - Basic Bot
module.exports = {
  // Message handler - responds to messages mentioning the bot
  onMessage: function(context) {
    try {
      const message = context.message;
      const userId = context.user.id;

      // Check if bot is mentioned
      if (message.mentions && message.mentions.length > 0) {
        return {
          text: `🌟 **Team Wellness AI** 🌟\n\nHello! I'm your wellness assistant.\n\nTry mentioning me with:\n• @WellnessBot help\n• @WellnessBot status\n• @WellnessBot wellness`
        };
      }

      // Analyze message for wellness insights
      const analysis = this.analyzeMessage(message);

      // Check for burnout signals
      if (this.detectBurnoutSignals(message.text)) {
        return {
          text: `🔥 **Burnout Risk Detected**\n\nBased on recent communication patterns, there may be elevated burnout risk.\n\n🛡️ **Recommendations:**\n• Take a 15-minute break\n• Practice deep breathing\n• Consider workload adjustment`
        };
      }

      return null; // No response needed

    } catch (error) {
      console.error("Message handler error:", error);
      return { text: "Sorry, I encountered an error processing your message." };
    }
  },

  // Analyze message for wellness insights
  analyzeMessage: function(message) {
    const text = message.text.toLowerCase();
    return {
      stressLevel: this.calculateStressScore(text),
      productivityScore: this.calculateProductivityScore(text),
      sentiment: this.analyzeSentiment(text)
    };
  },

  // Calculate stress score from message
  calculateStressScore: function(text) {
    const stressWords = ['overwhelmed', 'stressed', 'burnout', 'exhausted', 'deadline', 'urgent'];
    let score = 0;
    stressWords.forEach(word => {
      if (text.includes(word)) score += 2;
    });
    return Math.min(10, score);
  },

  // Calculate productivity score from message
  calculateProductivityScore: function(text) {
    const positiveWords = ['completed', 'finished', 'progress', 'achieved', 'solution'];
    let score = 5;
    positiveWords.forEach(word => {
      if (text.includes(word)) score += 1;
    });
    return Math.min(10, score);
  },

  // Analyze sentiment
  analyzeSentiment: function(text) {
    const positiveWords = ['great', 'good', 'excellent', 'awesome', 'thanks'];
    const negativeWords = ['bad', 'terrible', 'awful', 'stressed', 'overwhelmed'];

    let positive = 0, negative = 0;
    positiveWords.forEach(word => { if (text.includes(word)) positive++; });
    negativeWords.forEach(word => { if (text.includes(word)) negative++; });

    if (positive > negative) return 'positive';
    if (negative > positive) return 'negative';
    return 'neutral';
  },

  // Detect burnout signals
  detectBurnoutSignals: function(text) {
    const burnoutWords = ['burnout', 'exhausted', 'overwhelmed', 'can\'t cope', 'too much'];
    return burnoutWords.some(word => text.includes(word));
  }
};