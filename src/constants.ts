export interface BrainRegion {
  id: string;
  name: string;
  description: string;
  function: string;
  color?: string;
}

export const BRAIN_REGIONS: Record<string, BrainRegion> = {
  "Frontal Lobe": {
    id: "frontal",
    name: "Frontal Lobe",
    function: "Executive Function & Movement",
    description: "The frontal lobe is the part of the brain that controls important cognitive skills in humans, such as emotional expression, problem solving, memory, language, judgment, and sexual behaviors. It is, in essence, the 'control panel' of our personality and our ability to communicate."
  },
  "Parietal Lobe": {
    id: "parietal",
    name: "Parietal Lobe",
    function: "Sensation & Perception",
    description: "The parietal lobe is at the back of the brain and is divided into two functional regions. One involves sensation and perception and the other is concerned with integrating sensory input, primarily with the visual system."
  },
  "Occipital Lobe": {
    id: "occipital",
    name: "Occipital Lobe",
    function: "Visual Processing",
    description: "The occipital lobe is the visual processing center of the mammalian brain containing most of the anatomical region of the visual cortex."
  },
  "Temporal Lobe": {
    id: "temporal",
    name: "Temporal Lobe",
    function: "Memory & Auditory Processing",
    description: "The temporal lobe is involved in primary auditory perception, such as hearing, and holds the primary auditory cortex. It also houses the hippocampus, which is critical for memory formation."
  },
  "Cerebellum": {
    id: "cerebellum",
    name: "Cerebellum",
    function: "Balance & Coordination",
    description: "The cerebellum is a major feature of the hindbrain of all vertebrates. Although usually smaller than the cerebrum, in some animals such as the mormyrid fishes it may be as large as or even larger. In humans, the cerebellum plays an important role in motor control."
  },
  "Brainstem": {
    id: "brainstem",
    name: "Brainstem",
    function: "Vital Life Functions",
    description: "The brainstem is the posterior part of the brain, adjoining and structurally continuous with the spinal cord. It provides the main motor and sensory nerve supply to the face and neck via the cranial nerves."
  }
};
