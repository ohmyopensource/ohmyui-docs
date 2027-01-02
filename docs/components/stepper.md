---
description: Stepper of OhMyUI! for Angular, React and Flutter, a process split into steps, with checks, errors and its own buttons.
components: [Stepper, Step]
---

<script setup>
import examples from '../.vitepress/generated/stepper.json';
</script>

# Stepper

A long process in a few steps, such as an enrollment: the user sees how many there are, and fills one at a time. Three to five steps work best. For a short form one page is faster.

<Example :html="examples.basic" layout="full" />

::: code-group

```html [Angular]
<ohmyui-stepper [(activeIndex)]="step" (finished)="enroll()">
  <ohmyui-step label="Course">
    <ohmyui-input label="Name of the course" />
  </ohmyui-step>
  <ohmyui-step label="Profile" description="Your data">
    <ohmyui-input label="Full name" />
  </ohmyui-step>
  <ohmyui-step label="Summary">Check your data.</ohmyui-step>
</ohmyui-stepper>
```

```tsx [React]
<OhmyuiStepper
  steps={[
    { label: 'Course', content: <OhmyuiInput label="Name of the course" /> },
    {
      label: 'Profile',
      description: 'Your data',
      content: <OhmyuiInput label="Full name" />,
    },
    { label: 'Summary', content: 'Check your data.' },
  ]}
  defaultActiveIndex={1}
  onFinished={enroll}
/>
```

```dart [Flutter]
OhmyuiStepper(
  steps: const <OhmyuiStep>[
    OhmyuiStep(label: 'Course', child: CourseForm()),
    OhmyuiStep(
      label: 'Profile',
      description: 'Your data',
      child: ProfileForm(),
    ),
    OhmyuiStep(label: 'Summary', child: Summary()),
  ],
  activeIndex: step,
  onChanged: (int index) => setState(() => step = index),
  onFinished: enroll,
);
```

:::

The values of the fields stay when the user moves between the steps. When the labels do not fit in a row, only the circles stay, with the label of the active step below them.

## One step after the other

With `linear` a step opens only when the ones before it are completed. By default a step is completed when the user moves past it. Set `completed` to say it yourself, from the check of its fields: a press on "Next" then tells `blocked` with the step to correct.

::: code-group

```html [Angular]
<ohmyui-stepper
  [linear]="true"
  [(activeIndex)]="step"
  (blocked)="showErrors = true"
  (finished)="enroll()"
>
  <ohmyui-step label="Course" [completed]="course !== ''">
    <ohmyui-input
      label="Name of the course"
      [(ngModel)]="course"
      [errorMessage]="showErrors && !course ? 'Write the course' : ''"
    />
  </ohmyui-step>
  <ohmyui-step label="Summary">{{ course }}</ohmyui-step>
</ohmyui-stepper>
```

```tsx [React]
import { useState } from 'react';
import { OhmyuiInput, OhmyuiStepper } from '@ohmyopensource/ohmyui-react';

export function Enrollment({ enroll }: { enroll: () => void }) {
  const [course, setCourse] = useState('');
  const [showErrors, setShowErrors] = useState(false);
  return (
    <OhmyuiStepper
      linear
      steps={[
        {
          label: 'Course',
          completed: course !== '',
          content: (
            <OhmyuiInput
              label="Name of the course"
              value={course}
              onInputChange={setCourse}
              errorMessage={showErrors && !course ? 'Write the course' : ''}
            />
          ),
        },
        { label: 'Summary', content: course },
      ]}
      onBlocked={() => setShowErrors(true)}
      onFinished={enroll}
    />
  );
}
```

```dart [Flutter]
OhmyuiStepper(
  linear: true,
  steps: <OhmyuiStep>[
    OhmyuiStep(
      label: 'Course',
      completed: course.isNotEmpty,
      child: OhmyuiInput(
        label: 'Name of the course',
        errorMessage: showErrors && course.isEmpty ? 'Write the course' : '',
        onChanged: (String value) => setState(() => course = value),
      ),
    ),
    OhmyuiStep(label: 'Summary', child: Text(course)),
  ],
  activeIndex: step,
  onChanged: (int index) => setState(() => step = index),
  onBlocked: (int index) => setState(() => showErrors = true),
  onFinished: enroll,
);
```

:::

## Vertical

In a column the content opens under its step: good for a narrow space, and for long texts. A step can also be `optional`, or show an `errorMessage`.

<Example :html="examples.vertical" layout="full" />

::: code-group

```html [Angular]
<ohmyui-stepper orientation="vertical" [(activeIndex)]="step">
  <ohmyui-step label="Course">Algebra</ohmyui-step>
  <ohmyui-step label="Documents" errorMessage="The photo is missing" />
  <ohmyui-step label="Notifications" [optional]="true">
    Choose how to hear about new grades.
  </ohmyui-step>
</ohmyui-stepper>
```

```tsx [React]
<OhmyuiStepper
  orientation="vertical"
  steps={[
    { label: 'Course', content: 'Algebra' },
    { label: 'Documents', errorMessage: 'The photo is missing' },
    {
      label: 'Notifications',
      optional: true,
      content: 'Choose how to hear about new grades.',
    },
  ]}
  defaultActiveIndex={2}
/>
```

```dart [Flutter]
OhmyuiStepper(
  orientation: .vertical,
  steps: const <OhmyuiStep>[
    OhmyuiStep(label: 'Course', child: Text('Algebra')),
    OhmyuiStep(label: 'Documents', errorMessage: 'The photo is missing'),
    OhmyuiStep(
      label: 'Notifications',
      optional: true,
      child: Text('Choose how to hear about new grades.'),
    ),
  ],
  activeIndex: step,
  onChanged: changeStep,
);
```

:::

To use buttons of your own, turn off `showNavigation` and change `activeIndex`.

## Options

<!--@include: ../.vitepress/generated/stepper.md-->
