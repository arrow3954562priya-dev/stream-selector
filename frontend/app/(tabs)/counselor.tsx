import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/src/components/icon";
import { useCounselor } from "@/src/api";
import { useT } from "@/src/i18n";
import { makeStyles, radius, spacing, useTheme } from "@/src/theme";

const AI_IMG = "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHNvZnQlMjAzZCUyMHNoYXBlcyUyMGVkdWNhdGlvbnxlbnwwfHx8fDE3OTA2NDYyNjJ8MA&ixlib=rb-4.1.0&q=85";

type Msg = { role: "user" | "assistant"; content: string };

const STARTERS = {
  en: [
    "What can I do with PCM?",
    "Best fields for biology students?",
    "Courses after Commerce?",
    "I like computers — what should I study?",
  ],
  ta: [
    "PCM படித்தால் என்ன படிக்கலாம்?",
    "உயிரியல் மாணவர்களுக்கு சிறந்த துறைகள்?",
    "வணிகத்திற்குப் பிறகு பாடநெறிகள்?",
    "எனக்கு கணினி பிடிக்கும் — என்ன படிக்கலாம்?",
  ],
};

export default function Counselor() {
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  const { colors } = useTheme();
  const { t, lang } = useT();
  const listRef = useRef<FlatList<Msg>>(null);
  const params = useLocalSearchParams<{ prefill?: string }>();

  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState<string | undefined>(undefined);
  const counselor = useCounselor();

  useEffect(() => {
    if (params.prefill) setInput(String(params.prefill));
  }, [params.prefill]);

  const send = (text: string) => {
    const msg = text.trim();
    if (!msg || counselor.isPending) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: msg }]);
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 50);

    counselor.mutate(
      { session_id: sessionId, message: msg },
      {
        onSuccess: (data) => {
          setSessionId(data.session_id);
          setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
          setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 50);
        },
        onError: () => {
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: lang === "ta" ? "மன்னிக்கவும், அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும்." : "Sorry, I couldn't reply. Please try again." },
          ]);
        },
      },
    );
  };

  const empty = messages.length === 0;

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <View style={styles.avatar}>
          <Icon name="robot-happy" size={20} color={colors.onBrandPrimary} />
        </View>
        <View>
          <Text style={styles.headerTitle}>Vazhi</Text>
          <Text style={styles.headerSub}>{t("aiCounselor")}</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "translate-with-padding"}
      >
        {empty ? (
          <View style={styles.emptyWrap}>
            <Image source={{ uri: AI_IMG }} style={styles.emptyImg} contentFit="cover" transition={300} />
            <Text style={styles.emptyText}>{t("counselorWelcome")}</Text>
            <View style={styles.chips}>
              {STARTERS[lang].map((s, i) => (
                <Pressable
                  key={i}
                  testID={`starter-chip-${i}`}
                  style={styles.chip}
                  onPress={() => {
                    Haptics.selectionAsync();
                    setInput(s);
                  }}
                >
                  <Text style={styles.chipText}>{s}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : (
          <FlatList
            ref={listRef}
            testID="chat-list"
            data={messages}
            keyExtractor={(_, i) => String(i)}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
            onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.bubble,
                  item.role === "user" ? styles.userBubble : styles.aiBubble,
                ]}
              >
                <Text style={item.role === "user" ? styles.userText : styles.aiText}>
                  {item.content}
                </Text>
              </View>
            )}
            ListFooterComponent={
              counselor.isPending ? (
                <View style={[styles.bubble, styles.aiBubble, styles.typing]}>
                  <ActivityIndicator size="small" color={colors.brandPrimary} />
                  <Text style={styles.aiText}>Vazhi...</Text>
                </View>
              ) : null
            }
          />
        )}

        <View style={[styles.composer, { paddingBottom: spacing.sm }]}>
          <TextInput
            testID="chat-input"
            value={input}
            onChangeText={setInput}
            placeholder={t("askPlaceholder")}
            placeholderTextColor={colors.muted}
            style={styles.textInput}
            multiline
            onSubmitEditing={() => send(input)}
          />
          <Pressable
            testID="chat-send-button"
            style={[styles.sendBtn, (!input.trim() || counselor.isPending) && styles.sendBtnDisabled]}
            onPress={() => send(input)}
            disabled={!input.trim() || counselor.isPending}
          >
            <Icon name="send" size={20} color={colors.onBrandPrimary} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.surface },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 0.5,
    borderBottomColor: c.divider,
    backgroundColor: c.surface,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: c.brandPrimary,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: 17, fontWeight: "800", color: c.onSurface },
  headerSub: { fontSize: 12, color: c.muted },

  emptyWrap: { flex: 1, alignItems: "center", justifyContent: "center", padding: spacing.xl },
  emptyImg: { width: 120, height: 120, borderRadius: radius.lg, marginBottom: spacing.lg },
  emptyText: {
    fontSize: 16,
    fontWeight: "600",
    color: c.onSurface,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: spacing.lg,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, justifyContent: "center" },
  chip: {
    backgroundColor: c.surfaceSecondary,
    borderWidth: 1,
    borderColor: c.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  chipText: { fontSize: 13, color: c.onSurfaceSecondary, fontWeight: "600" },

  bubble: { maxWidth: "85%", padding: spacing.md, borderRadius: radius.md },
  userBubble: { alignSelf: "flex-end", backgroundColor: c.brandPrimary, borderBottomRightRadius: radius.sm },
  aiBubble: { alignSelf: "flex-start", backgroundColor: c.surfaceSecondary, borderBottomLeftRadius: radius.sm },
  userText: { color: c.onBrandPrimary, fontSize: 14, lineHeight: 21 },
  aiText: { color: c.onSurface, fontSize: 14, lineHeight: 21 },
  typing: { flexDirection: "row", alignItems: "center", gap: spacing.sm },

  composer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    borderTopWidth: 0.5,
    borderTopColor: c.divider,
    backgroundColor: c.surface,
  },
  textInput: {
    flex: 1,
    maxHeight: 120,
    minHeight: 44,
    backgroundColor: c.surfaceTertiary,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    color: c.onSurface,
    fontSize: 15,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: c.brandPrimary,
    alignItems: "center",
    justifyContent: "center",
  },
  sendBtnDisabled: { opacity: 0.4 },
}));
