// Team Wellness Analytics Engine - Predict Burnout Risk Function

exports.handler = function(request, response) {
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