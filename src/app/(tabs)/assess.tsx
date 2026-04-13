import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/layout/screen-container';
import { ThemedText } from '@/components/ui/themed-text';
import { ThemedButton } from '@/components/ui/themed-button';
import { LoadingIndicator } from '@/components/ui/loading-indicator';
import { useAuth } from '@/providers/auth-provider';
import {
  assessmentTree,
  ROOT_NODE_ID,
  isLeaf,
  getNextNode,
  getResult,
} from '@/features/assessment/decision-tree';
import {
  saveAssessment,
  fetchLatestAssessment,
} from '@/features/assessment/api';
import { fetchPathBySlug } from '@/features/content/api';
import type { AssessmentNode, AssessmentResult } from '@/features/assessment/types';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

type ScreenState = 'intro' | 'question' | 'result';

interface HistoryEntry {
  nodeId: string;
  optionId: string;
}

export default function AssessScreen() {
  const router = useRouter();
  const { start } = useLocalSearchParams<{ start?: string }>();
  const { user } = useAuth();

  const [screenState, setScreenState] = useState<ScreenState>('intro');
  const [currentNodeId, setCurrentNodeId] = useState(ROOT_NODE_ID);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [previousPath, setPreviousPath] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [questionCount, setQuestionCount] = useState(0);

  const fadeAnim = useRef(new Animated.Value(1)).current;

  // Load previous assessment result on mount
  useEffect(() => {
    async function loadPrevious() {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const latest = await fetchLatestAssessment(user.id);
        if (latest) {
          setPreviousPath(latest.path_id);
        }
      } catch {
        // No previous assessment -- that is fine
      }
      setLoading(false);
    }
    loadPrevious();
  }, [user]);

  // Auto-start assessment if coming from onboarding
  useEffect(() => {
    if (start === 'true' && !loading) {
      startAssessment();
    }
  }, [start, loading]);

  const animateTransition = useCallback(
    (callback: () => void) => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }).start(() => {
        callback();
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }).start();
      });
    },
    [fadeAnim],
  );

  const startAssessment = useCallback(() => {
    setCurrentNodeId(ROOT_NODE_ID);
    setAnswers({});
    setHistory([]);
    setResult(null);
    setQuestionCount(1);
    setScreenState('question');
  }, []);

  const handleOptionSelect = useCallback(
    (optionId: string) => {
      const nextNode = getNextNode(currentNodeId, optionId);

      const newAnswers = { ...answers, [currentNodeId]: optionId };
      const newHistory = [...history, { nodeId: currentNodeId, optionId }];

      setAnswers(newAnswers);
      setHistory(newHistory);

      if (isLeaf(nextNode)) {
        const assessmentResult = getResult(nextNode);
        if (assessmentResult) {
          assessmentResult.answers = newAnswers;
          setResult(assessmentResult);

          // Save result to Supabase
          if (user) {
            setSaving(true);
            fetchPathBySlug(assessmentResult.pathSlug)
              .then((path) =>
                saveAssessment(user.id, path.id, newAnswers),
              )
              .then(() => setSaving(false))
              .catch(() => setSaving(false));
          }

          animateTransition(() => setScreenState('result'));
        }
      } else {
        animateTransition(() => {
          setCurrentNodeId(nextNode.id);
          setQuestionCount((c) => c + 1);
        });
      }
    },
    [currentNodeId, answers, history, user, animateTransition],
  );

  const handleBack = useCallback(() => {
    if (history.length === 0) {
      setScreenState('intro');
      return;
    }
    const prev = history[history.length - 1];
    const newHistory = history.slice(0, -1);
    const newAnswers = { ...answers };
    delete newAnswers[prev.nodeId];

    animateTransition(() => {
      setHistory(newHistory);
      setAnswers(newAnswers);
      setCurrentNodeId(prev.nodeId);
      setQuestionCount((c) => c - 1);
    });
  }, [history, answers, animateTransition]);

  if (loading) {
    return (
      <ScreenContainer>
        <View style={styles.centered}>
          <LoadingIndicator />
        </View>
      </ScreenContainer>
    );
  }

  // ── Intro State ──────────────────────────────────────────────
  if (screenState === 'intro') {
    return (
      <ScreenContainer>
        <View style={styles.content}>
          <View style={styles.spacer} />
          <ThemedText variant="heading" style={styles.heading}>
            Discover Your Path
          </ThemedText>
          <ThemedText variant="body" style={styles.subtitle}>
            A reflective assessment to guide you to the sefirotic path you need
            right now. There are no wrong answers.
          </ThemedText>
          {previousPath && (
            <View style={styles.previousResult}>
              <ThemedText variant="caption" style={styles.previousLabel}>
                You have a previous result on file
              </ThemedText>
            </View>
          )}
          <View style={styles.spacer} />
          <ThemedButton
            title="Begin Assessment"
            onPress={startAssessment}
            style={styles.fullButton}
          />
          {previousPath && (
            <ThemedButton
              title="Retake Assessment"
              variant="secondary"
              onPress={startAssessment}
              style={styles.retakeButton}
            />
          )}
        </View>
      </ScreenContainer>
    );
  }

  // ── Question State ───────────────────────────────────────────
  if (screenState === 'question') {
    const currentNode = assessmentTree[currentNodeId] as AssessmentNode;
    const dimensionLabels: Record<string, string> = {
      emotional: 'reflecting on your emotional world',
      intellectual: 'exploring your mind',
      physical: 'tuning into your body',
      integrative: 'bringing it together',
    };

    return (
      <ScreenContainer>
        <View style={styles.content}>
          {/* Progress bar */}
          <View style={styles.progressContainer}>
            <View
              style={[
                styles.progressBar,
                { width: `${Math.min((questionCount / 5) * 100, 100)}%` },
              ]}
            />
          </View>

          <View style={styles.questionHeader}>
            <TouchableOpacity onPress={handleBack} style={styles.backButton}>
              <ThemedText variant="label" style={styles.backText}>
                {history.length === 0 ? 'Cancel' : 'Back'}
              </ThemedText>
            </TouchableOpacity>
            <ThemedText variant="caption">
              Question {questionCount} of ~5
            </ThemedText>
          </View>

          <Animated.View style={[styles.questionBody, { opacity: fadeAnim }]}>
            <ThemedText variant="heading" style={styles.questionText}>
              {currentNode.question}
            </ThemedText>
            <ThemedText variant="caption" style={styles.dimensionLabel}>
              {dimensionLabels[currentNode.dimension] ?? ''}
            </ThemedText>

            <View style={styles.optionsContainer}>
              {currentNode.options.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  style={styles.optionCard}
                  activeOpacity={0.7}
                  onPress={() => handleOptionSelect(option.id)}
                >
                  <ThemedText variant="body" style={styles.optionText}>
                    {option.text}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>
        </View>
      </ScreenContainer>
    );
  }

  // ── Result State ─────────────────────────────────────────────
  if (screenState === 'result' && result) {
    const pathDescriptions: Record<string, string> = {
      'chesed-gevurah':
        'Explore practices that balance loving-kindness with healthy boundaries -- yoga, meditation, and journaling to honor both sides of your heart.',
      'chochmah-chesed':
        'Tap into intuitive wisdom and channel it into generous, open-hearted action through contemplative movement and reflective practice.',
      'binah-gevurah':
        'Deepen your understanding and cultivate inner strength through focused meditation, structured yoga, and contemplative journaling.',
    };

    return (
      <ScreenContainer>
        <View style={styles.content}>
          <View style={styles.spacer} />

          <View style={styles.resultBadge}>
            <ThemedText variant="caption" style={styles.resultBadgeText}>
              Your Path
            </ThemedText>
          </View>

          <ThemedText variant="heading" style={styles.resultPathName}>
            {result.pathName}
          </ThemedText>

          <ThemedText variant="body" style={styles.resultMessage}>
            {result.reflectiveMessage}
          </ThemedText>

          <ThemedText variant="body" style={styles.resultDescription}>
            {pathDescriptions[result.pathSlug]}
          </ThemedText>

          {saving && (
            <ThemedText variant="caption" style={styles.savingText}>
              Saving your result...
            </ThemedText>
          )}

          <View style={styles.spacer} />

          <ThemedButton
            title="Explore This Path"
            onPress={() => router.push('/(tabs)/browse')}
            style={styles.fullButton}
          />
          <ThemedButton
            title="Retake Assessment"
            variant="ghost"
            onPress={startAssessment}
            style={styles.retakeButton}
          />
        </View>
      </ScreenContainer>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
  spacer: {
    flex: 1,
  },
  heading: {
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    textAlign: 'center',
    color: colors.text.secondary,
    paddingHorizontal: spacing.lg,
  },
  previousResult: {
    marginTop: spacing.xl,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.lavender[50],
    borderRadius: 12,
  },
  previousLabel: {
    textAlign: 'center',
    color: colors.lavender[500],
  },
  fullButton: {
    width: '100%',
    marginBottom: spacing.md,
  },
  retakeButton: {
    width: '100%',
    marginBottom: spacing['3xl'],
  },

  // Question state
  progressContainer: {
    height: 3,
    backgroundColor: colors.neutral[200],
    borderRadius: 2,
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: colors.teal[300],
    borderRadius: 2,
  },
  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  backButton: {
    paddingVertical: spacing.xs,
    paddingRight: spacing.md,
  },
  backText: {
    color: colors.text.secondary,
  },
  questionBody: {
    flex: 1,
  },
  questionText: {
    marginBottom: spacing.md,
  },
  dimensionLabel: {
    color: colors.text.muted,
    marginBottom: spacing['2xl'],
    fontStyle: 'italic',
  },
  optionsContainer: {
    gap: spacing.md,
  },
  optionCard: {
    borderWidth: 1,
    borderColor: colors.neutral[200],
    borderRadius: 16,
    padding: spacing.lg,
    backgroundColor: colors.surface,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  optionText: {
    color: colors.text.primary,
    lineHeight: 22,
  },

  // Result state
  resultBadge: {
    alignSelf: 'center',
    backgroundColor: colors.gold[100],
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.lg,
    borderRadius: 20,
    marginBottom: spacing.lg,
  },
  resultBadgeText: {
    color: colors.gold[500],
    fontWeight: '600',
  },
  resultPathName: {
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  resultMessage: {
    textAlign: 'center',
    color: colors.text.secondary,
    lineHeight: 24,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.sm,
  },
  resultDescription: {
    textAlign: 'center',
    color: colors.text.muted,
    lineHeight: 22,
    paddingHorizontal: spacing.md,
  },
  savingText: {
    textAlign: 'center',
    marginTop: spacing.md,
    color: colors.text.muted,
  },
});
