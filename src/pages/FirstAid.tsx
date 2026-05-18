import { useState } from 'react';
import { Heart, Droplets, Flame, Brain, Bone, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const guides = [
  {
    id: 'cpr',
    icon: Heart,
    title: 'CPR (Cardiopulmonary Resuscitation)',
    color: 'text-emergency-high',
    bg: 'bg-red-50',
    steps: [
      'Call emergency services immediately',
      'Place the person on their back on a firm surface',
      'Kneel beside the person\'s neck and shoulders',
      'Place the heel of one hand on the center of the chest',
      'Place your other hand on top and interlock fingers',
      'Push hard and fast: 2 inches deep, 100-120 compressions/min',
      'After 30 compressions, tilt head back and give 2 rescue breaths',
      'Continue 30:2 ratio until help arrives',
    ],
  },
  {
    id: 'bleeding',
    icon: Droplets,
    title: 'Severe Bleeding Control',
    color: 'text-primary',
    bg: 'bg-red-50',
    steps: [
      'Apply direct pressure with a clean cloth',
      'Do NOT remove the cloth — add more layers if soaked',
      'Elevate the injured area above the heart if possible',
      'Apply a tourniquet above the wound if bleeding is life-threatening',
      'Keep the person warm and calm',
      'Call emergency services immediately',
    ],
  },
  {
    id: 'burns',
    icon: Flame,
    title: 'Burns Treatment',
    color: 'text-emergency-medium',
    bg: 'bg-orange-50',
    steps: [
      'Cool the burn under cool running water for at least 10 minutes',
      'Remove jewelry or tight clothing near the burn area',
      'Do NOT apply ice, butter, or toothpaste',
      'Cover with a sterile, non-fluffy bandage',
      'Take over-the-counter pain medication if needed',
      'Seek medical attention for burns larger than your palm',
    ],
  },
  {
    id: 'choking',
    icon: AlertTriangle,
    title: 'Choking (Heimlich Maneuver)',
    color: 'text-emergency-high',
    bg: 'bg-red-50',
    steps: [
      'Stand behind the person and wrap your arms around their waist',
      'Make a fist with one hand and place it above the navel',
      'Grasp the fist with your other hand',
      'Perform quick, upward thrusts',
      'Repeat until the object is expelled or the person becomes unconscious',
      'If unconscious, begin CPR and call emergency services',
    ],
  },
  {
    id: 'fracture',
    icon: Bone,
    title: 'Fracture & Bone Injury',
    color: 'text-muted-foreground',
    bg: 'bg-secondary',
    steps: [
      'Do NOT move the injured limb',
      'Apply ice wrapped in cloth to reduce swelling',
      'Immobilize the area with a splint if trained',
      'Keep the person still and comfortable',
      'Call for emergency medical help',
    ],
  },
  {
    id: 'stroke',
    icon: Brain,
    title: 'Stroke Recognition (FAST)',
    color: 'text-primary',
    bg: 'bg-red-50',
    steps: [
      'F — Face: Ask the person to smile. Is one side drooping?',
      'A — Arms: Ask them to raise both arms. Does one drift down?',
      'S — Speech: Ask them to repeat a phrase. Is speech slurred?',
      'T — Time: Call emergency services IMMEDIATELY if any signs present',
      'Note the time symptoms first appeared',
      'Do NOT give food, drink, or medication',
    ],
  },
];

export default function FirstAid() {
  const [expanded, setExpanded] = useState<string | null>('cpr');

  return (
    <div className="container py-8 space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">First Aid Guide</h1>
        <p className="text-muted-foreground">Step-by-step emergency instructions</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {guides.map(({ id, icon: Icon, title, color, bg, steps }) => (
          <Card key={id} className="overflow-hidden">
            <button
              className="flex w-full items-center gap-4 p-5 text-left hover:bg-secondary/50 transition-colors"
              onClick={() => setExpanded(expanded === id ? null : id)}
            >
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${bg} ${color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <span className="flex-1 font-display font-semibold">{title}</span>
              {expanded === id ? <ChevronUp className="h-5 w-5 text-muted-foreground" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />}
            </button>
            {expanded === id && (
              <CardContent className="pt-0 pb-5 fade-in">
                <ol className="space-y-3 ml-2">
                  {steps.map((step, i) => (
                    <li key={i} className="flex gap-3 text-sm">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
