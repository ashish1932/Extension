// Team Wellness Dashboard - Simplified Version
const WellnessDashboard = {
  name: "Wellness Dashboard",
  type: "widget",
  description: "AI-powered wellness analytics dashboard",
  version: "1.0",

  render: function(context) {
    return {
      type: "list",
      title: "🧠 Team Wellness Dashboard",
      elements: [
        {
          type: "label",
          text: "🏆 Overall Wellness Score: 82% ↗️"
        },
        {
          type: "label",
          text: "🔥 Burnout Risk: 64% (Medium)"
        },
        {
          type: "label",
          text: "📊 Meeting Load: 65% of work week"
        },
        {
          type: "label",
          text: "🎮 Top Performer: Alex Chen (450 pts)"
        }
      ],
      actions: [
        {
          type: "button",
          label: "🔥 Burnout Report",
          action: "generate_burnout_report"
        },
        {
          type: "button",
          label: "🧠 Behavior Analysis",
          action: "behavior_analysis"
        },
        {
          type: "button",
          label: "🌡️ Social Temperature",
          action: "social_temperature"
        },
        {
          type: "button",
          label: "🤝 Relationship Health",
          action: "relationship_health"
        },
        {
          type: "button",
          label: "🌡️ View Heatmap",
          action: "show_heatmap"
        }
      ]
    };
  },

  // Action handlers
  handleAction: function(action, context) {
    switch(action) {
      case "generate_burnout_report":
        return this.generateBurnoutReport(context);
      case "behavior_analysis":
        return this.showBehavioralAnalysis(context);
      case "social_temperature":
        return this.showSocialTemperature(context);
      case "relationship_health":
        return this.showRelationshipHealth(context);
      case "show_heatmap":
        return this.showDetailedHeatmap(context);
      default:
        return this.showDefaultResponse();
    }
  },

  generateBurnoutReport: function(context) {
    return {
      text: `🔥 **Burnout Risk Report** 🔥\n\n` +
            `**Overall Risk:** 64% (Medium-High)\n` +
            `**Trend:** Increasing ↗️\n` +
            `**Timeframe:** 2-3 weeks\n\n` +
            `🎯 **Key Risk Factors:**\n` +
            `• Meeting overload (65% of work week)\n` +
            `• Late night work patterns\n` +
            `• Limited recovery time\n\n` +
            `🛡️ **Prevention Strategies:**\n` +
            `• Implement no-meeting Fridays\n` +
            `• Schedule mandatory breaks\n` +
            `• Redistribute workload`
    };
  },

  showBehavioralAnalysis: function(context) {
    return {
      text: `🧠 **Behavioral Pattern Analysis** 🧠\n\n` +
            `**Team Behavioral Health:** 78/100 🟢\n\n` +
            `📊 **Detected Patterns:**\n` +
            `• Imposter Syndrome: Low (12% of team)\n` +
            `• Passive Burnout: Medium (23% of team)\n` +
            `• Communication Anxiety: Low (15% of team)\n\n` +
            `🎯 **Intervention Recommendations:**\n` +
            `• Implement confidence-building exercises\n` +
            `• Schedule regular check-ins for at-risk members\n` +
            `• Provide communication training`
    };
  },

  showSocialTemperature: function(context) {
    return {
      text: `🌡️ **Social Temperature** 🌡️\n\n` +
            `**Current Reading:** 76°F 🟢\n` +
            `**Vibe:** Warm & Collaborative\n\n` +
            `📊 **Temperature Breakdown:**\n` +
            `• Positivity Level: 78%\n` +
            `• Supportiveness: 82%\n` +
            `• Encouragement: 75%\n\n` +
            `🎯 **Mood Distribution:**\n` +
            `😊 Positive: 65%\n` +
            `😐 Neutral: 25%\n` +
            `😰 Stressed: 8%`
    };
  },

  showRelationshipHealth: function(context) {
    return {
      text: `🤝 **Team Relationship Health** 🤝\n\n` +
            `**Overall Score:** 82/100 🟢\n` +
            `**Trend:** Improving ↗️\n\n` +
            `📈 **Key Metrics:**\n` +
            `• Collaboration Quality: 85%\n` +
            `• Communication Effectiveness: 78%\n` +
            `• Trust Level: 88%\n\n` +
            `🎯 **Strengths:**\n` +
            `• Strong mutual support\n` +
            `• Effective feedback culture\n` +
            `• Good conflict management`
    };
  },

  showDetailedHeatmap: function(context) {
    return {
      text: `🌡️ **Wellness Heatmap** 🌡️\n\n` +
            `**Stress & Productivity by Time:**\n\n` +
            `🕐 **Time Analysis:**\n` +
            `🟢 6-9 AM: 25% stress, 85% productivity\n` +
            `🟡 9-12 PM: 45% stress, 92% productivity\n` +
            `🔴 12-3 PM: 68% stress, 78% productivity\n` +
            `🟠 3-6 PM: 55% stress, 82% productivity\n\n` +
            `💡 **Key Insights:**\n` +
            `• Peak stress: 2:00 PM (68%)\n` +
            `• Peak productivity: 10:30 AM (92%)\n` +
            `• Optimal work window: 9:30 AM - 11:30 AM`
    };
  },

  showDefaultResponse: function() {
    return {
      text: "🤖 **Wellness Dashboard**\n\nAccess advanced analytics, burnout predictions, and wellness insights."
    };
  }
};

module.exports = WellnessDashboard;