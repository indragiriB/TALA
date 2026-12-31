import { findScene } from '@/engine/storyEngine';
import type { Answer, Case, Choice, Scene } from '@/types/models';

export type CharacterMood = 'idle' | 'happy' | 'worried' | 'surprised' | 'thinking';

/**
 * Menyimpulkan ekspresi wajah tokoh secara ringan dari isi pesannya
 * agar gambar profil ikut hidup mengikuti suasana obrolan.
 */
export function inferCharacterMood(text?: string): CharacterMood {
  if (!text) return 'idle';
  const lower = text.toLowerCase();

  if (
    /😭|😢|maaf|sedih|panik|takut|rugi|dirumahkan|kelaparan|belum ngerjain|parah|bingung|kecewa|kesal|jebakan|menyalahkan|sakit|berhenti beroperasi|terpaksa|gagal/.test(
      lower,
    )
  ) {
    return 'worried';
  }
  if (/seriusan|\?!|hah|woy|kaget|hilang lagi|ternyata|ramai|menyebar|mengejek|menjauh/.test(lower)) {
    return 'surprised';
  }
  if (
    /asik|hebat|terima kasih|makasih|setuju|bagus|semangat|selamat|hahaha|😊|😄|sepakat|lega|terbantu|terbuka|memahami|bersedia/.test(
      lower,
    )
  ) {
    return 'happy';
  }
  if (/\?|menurutmu|gimana|bagaimana|kenapa|siapa|cek dulu/.test(lower)) {
    return 'thinking';
  }
  return 'idle';
}

const ABBREVIATIONS = /(?:^|\s)(?:pak|bu|dr|prof|rp|no|dst|dll|dsb|jl)\.$/i;

/**
 * Memecah teks panjang menjadi potongan dialog pendek agar nyaman dibaca
 * ala visual novel (1–2 baris singkat per ketukan) tanpa mengubah teks asli.
 */
export function splitDialogueText(text: string, maxChars = 96): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxChars) return [cleaned];

  // Pecah berdasarkan akhir kalimat, kecuali singkatan umum seperti "Pak." atau "Bu."
  const rawParts = cleaned.split(/(?<=[.!?…])\s+/);
  const sentences: string[] = [];
  for (const part of rawParts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (sentences.length > 0 && ABBREVIATIONS.test(sentences[sentences.length - 1])) {
      sentences[sentences.length - 1] = `${sentences[sentences.length - 1]} ${trimmed}`;
    } else {
      sentences.push(trimmed);
    }
  }

  // Bila satu kalimat masih terlalu panjang, pecah lembut di koma / kata hubung.
  const atomic: string[] = [];
  for (const sentence of sentences) {
    if (sentence.length <= maxChars) {
      atomic.push(sentence);
      continue;
    }

    let remaining = sentence;
    while (remaining.length > maxChars) {
      const slice = remaining.slice(0, maxChars);
      let breakAt = Math.max(slice.lastIndexOf(', '), slice.lastIndexOf('; '));
      if (breakAt >= Math.floor(maxChars * 0.45)) {
        breakAt += 1; // sertakan tanda koma/titik koma di akhir potongan pertama
      } else {
        const conjMatch = remaining
          .slice(Math.floor(maxChars * 0.4), maxChars)
          .search(/\s(?:dan|tapi|tetapi|namun|karena|padahal|sedangkan|sehingga|lalu)\s/i);
        if (conjMatch !== -1) {
          breakAt = Math.floor(maxChars * 0.4) + conjMatch;
        } else {
          breakAt = slice.lastIndexOf(' ');
        }
      }

      if (breakAt <= 0) break;
      atomic.push(remaining.slice(0, breakAt).trim());
      remaining = remaining.slice(breakAt).trim();
    }
    if (remaining) atomic.push(remaining);
  }

  // Gabungkan potongan yang bersebelahan selama masih muat agar tidak terlalu terpecah-pecah.
  const merged: string[] = [];
  for (const chunk of atomic) {
    const prev = merged[merged.length - 1];
    if (prev && prev.length + 1 + chunk.length <= maxChars) {
      merged[merged.length - 1] = `${prev} ${chunk}`;
    } else {
      merged.push(chunk);
    }
  }

  return merged;
}

const DEFAULT_PROMPT = 'Menurutmu, langkah apa yang paling tepat kamu ambil di situasi ini?';

/** Mengambil urutan pesan grup pada suatu adegan (jatuh kembali ke prompt pembicara). */
export function getSceneMessages(scene: Scene): Array<{ sender: string; text: string }> {
  const speakerName = scene.speakerName?.trim() || 'Tala';
  const prompt = scene.speakerPrompt?.trim() || DEFAULT_PROMPT;
  return scene.groupMessages && scene.groupMessages.length > 0
    ? scene.groupMessages
    : [{ sender: speakerName, text: prompt }];
}

export interface AnsweredTurn {
  answer: Answer;
  scene: Scene;
  choice: Choice | undefined;
}

/** Menyusun ulang giliran yang sudah dijawab untuk riwayat obrolan. */
export function buildAnsweredTurns(storyCase: Case, answers: Answer[]): AnsweredTurn[] {
  return answers.flatMap((answer) => {
    const scene = findScene(storyCase, answer.sceneId);
    if (!scene) return [];
    const choice = scene.choices.find((item) => item.id === answer.choiceId);
    return [{ answer, scene, choice }];
  });
}

/**
 * Teks pengganti alasan pada kontrak repository.
 * UI kini hanya meminta siswa memilih balasan; alasan otomatis dirangkai dari
 * teks pilihan dan konteksnya agar kontrak penyimpanan tetap terpenuhi.
 */
export function buildAutoReason(choice: Choice): string {
  const parts = [choice.text, choice.description, choice.consequence]
    .map((part) => part?.trim().replace(/\.+$/, '') ?? '')
    .filter((part) => part.length > 0);

  const base = parts.join('. ');
  const withEnding = /[.!?]$/.test(base) ? base : `${base}.`;
  const fallback = 'Aku memilih balasan ini setelah mempertimbangkan situasi cerita.';

  return withEnding.length >= 20 ? withEnding : fallback;
}

/**
 * Menggilir urutan pilihan secara deterministik tiap adegan agar siswa tidak
 * selalu melihat pilihan yang sama di posisi pertama. Isi pilihan tetap sama.
 */
export function rotateChoices(choices: Choice[], sceneId: string, stepNumber: number): Choice[] {
  if (choices.length <= 1) return choices;

  let hash = 0;
  for (const char of sceneId) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }
  const offset = (hash + Math.max(0, stepNumber - 1)) % choices.length;

  return [...choices.slice(offset), ...choices.slice(0, offset)];
}
