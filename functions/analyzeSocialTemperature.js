// Team Wellness Analytics Engine - Analyze Social Temperature Function

exports.handler = function(request, response) {
  try {
    const teamId = request.teamId || request.get("teamId");
    const temperature = calculateSocialTemperature(teamId);
    const moodDistribution = analyzeMoodDistribution(teamId);

    response.send({
      success: true,
      temperature: temperature.current,
      trend: temperature.trend,
      moodDistribution: moodDistribution,
      confidence: 87
    });

  } catch (error) {
    console.error("Social temperature analysis error:", error);
    response.send({
      success: false,
      error: error.message
    });
  }
};

// Helper functions

function calculateSocialTemperature(teamId) {
  return {
    current: 76,
    trend: 'improving'
  };
}

function analyzeMoodDistribution(teamId) {
  return {
    positive: 65,
    neutral: 25,
    stressed: 8,
    frustrated: 2
  };
}