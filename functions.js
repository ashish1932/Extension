// Team Wellness Analytics Engine - Zoho Cliq Functions

// Analyze Team Health Function
exports.analyzeTeamHealth = function(request, response) {
  try {
    const teamId = request.teamId || request.get("teamId");
    const timeRange = request.timeRange || request.get("timeRange") || "7d";

    const analysis = performComprehensiveAnalysis(teamId, timeRange);

    response.send({
      success: true,
      data: analysis,
      analysisId: generateAnalysisId(),
      timestamp: new Date().toISOString(),
      confidence: analysis.confidence || 85
    });

  } catch (error) {
    console.error("Team health analysis error:", error);
    response.send({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
};

// Predict Burnout Risk Function
exports.predictBurnoutRisk = function(request, response) {
  try {
    const teamId = request.teamId || request.get("teamId");
    const analysis = performComprehensiveAnalysis(teamId, "30d");
    const burnoutPrediction = calculateBurnoutProbability(analysis);

    response.send({
      success: true,
      prediction: burnoutPrediction,
      confidence: burnoutPrediction.confidence,
      timeframe: burnoutPrediction.timeframe,
      recommendations: burnoutPrediction.recommendations
    });

  } catch (error) {
    console.error("Burnout prediction error:", error);
    response.send({
      success: false,
      error: error.message
    });
  }
};

// Analyze Social Temperature Function
exports.analyzeSocialTemperature = function(request, response) {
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

function performComprehensiveAnalysis(teamId, timeRange) {
  const messages = getTeamMessages(teamId, timeRange);
  const stressAnalysis = analyzeStressMetrics(messages);
  const productivityAnalysis = analyzeProductivityMetrics(messages);

  return {
    stressLevel: stressAnalysis.score,
    productivityScore: productivityAnalysis.score,
    engagementLevel: 85,
    overallScore: Math.round((100 - stressAnalysis.score + productivityAnalysis.score) / 2),
    confidence: 85
  };
}

function calculateBurnoutProbability(analysis) {
  const riskScore = analysis.stressLevel * 0.7 + (100 - analysis.productivityScore) * 0.3;
  return {
    score: Math.min(100, riskScore),
    level: riskScore > 70 ? 'high' : riskScore > 40 ? 'medium' : 'low',
    confidence: 85,
    timeframe: '2-3 weeks',
    recommendations: ['Monitor stress levels', 'Schedule breaks', 'Review workload']
  };
}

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

function getTeamMessages(teamId, timeRange) {
  return [
    { id: '1', text: 'Just finished the project deadline!', createdTime: new Date().toISOString() },
    { id: '2', text: 'Feeling a bit overwhelmed with tasks.', createdTime: new Date(Date.now() - 3600000).toISOString() }
  ];
}

function analyzeStressMetrics(messages) {
  let totalStress = 0;
  messages.forEach(msg => {
    if (msg.text.toLowerCase().includes('overwhelmed') || msg.text.toLowerCase().includes('stressed')) {
      totalStress += 3;
    }
  });
  return {
    score: Math.min(100, totalStress * 10)
  };
}

function analyzeProductivityMetrics(messages) {
  let productiveScore = 50;
  messages.forEach(msg => {
    if (msg.text.toLowerCase().includes('completed') || msg.text.toLowerCase().includes('finished')) {
      productiveScore += 2;
    }
  });
  return {
    score: Math.min(100, productiveScore)
  };
}

function generateAnalysisId() {
  return `analysis_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}