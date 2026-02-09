
import { Algorithm, DryRunStep, Category } from './types';

export const ALGORITHMS: Algorithm[] = [
  {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'Algorithms',
    problem: 'Sort an array by repeatedly swapping adjacent elements if they are in the wrong order.',
    explanation: `Bubble Sort is the simplest sorting algorithm. Think of it like bubbles in a soda: the largest elements "bubble up" to the top of the list.

How it works:
1. Start at the beginning of the array.
2. Compare the first two elements.
3. If the first is larger than the second, swap them.
4. Move to the next pair and repeat until the end.
5. Repeat this entire process for the whole array until no swaps are needed.`,
    pythonCode: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        # We stop i steps early because 
        # last i elements are already sorted
        for j in range(0, n - i - 1):
            # Compare current element with next
            if arr[j] > arr[j + 1]:
                # Swap them if in wrong order
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`,
    complexity: {
      time: 'O(n²)',
      space: 'O(1)'
    },
    generateSteps: (input: number[]): DryRunStep[] => {
      const steps: DryRunStep[] = [];
      const arr = [...input];
      const n = arr.length;

      steps.push({
        array: [...arr],
        highlights: [],
        swappedIndices: [],
        description: "Let's start sorting this list. Our goal is to move larger numbers to the right.",
        lineNumber: 1
      });

      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          steps.push({
            array: [...arr],
            highlights: [j, j + 1],
            swappedIndices: [],
            description: `Comparing index ${j} (${arr[j]}) and index ${j+1} (${arr[j+1]}). Is ${arr[j]} > ${arr[j+1]}?`,
            lineNumber: 8
          });

          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            steps.push({
              array: [...arr],
              highlights: [],
              swappedIndices: [j, j + 1],
              description: `Yes! So we swap ${arr[j+1]} and ${arr[j]}.`,
              lineNumber: 10
            });
          }
        }
      }

      steps.push({
        array: [...arr],
        highlights: [],
        swappedIndices: [],
        description: "The list is now fully sorted. Great job!",
        lineNumber: 11
      });

      return steps;
    }
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    category: 'Algorithms',
    problem: 'Find the index of a target value in a sorted array by repeatedly dividing the search interval in half.',
    explanation: `Binary Search is like looking for a word in a physical dictionary. You don't start at page 1; you open it in the middle.

1. Find the middle element.
2. If it's the target, you're done!
3. If the target is smaller, search the left half.
4. If the target is larger, search the right half.
5. Repeat until found or the area becomes empty.

Note: The list MUST be sorted first!`,
    pythonCode: `def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    
    while low <= high:
        # Find the middle point
        mid = (low + high) // 2
        guess = arr[mid]
        
        if guess == target:
            return mid
        if guess > target:
            # Target is in the left half
            high = mid - 1
        else:
            # Target is in the right half
            low = mid + 1
    return -1`,
    complexity: {
      time: 'O(log n)',
      space: 'O(1)'
    },
    generateSteps: (input: number[]): DryRunStep[] => {
      const arr = [...input].sort((a, b) => a - b);
      const target = arr[arr.length - 2]; // Hardcode target for visual demo
      const steps: DryRunStep[] = [];
      let low = 0;
      let high = arr.length - 1;

      steps.push({
        array: [...arr],
        highlights: [],
        swappedIndices: [],
        description: `Looking for value ${target} in our sorted list.`,
        lineNumber: 1
      });

      while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        steps.push({
          array: [...arr],
          highlights: [low, high, mid],
          swappedIndices: [],
          description: `Range: ${low} to ${high}. Middle index is ${mid} (Value: ${arr[mid]}).`,
          lineNumber: 7
        });

        if (arr[mid] === target) {
          steps.push({
            array: [...arr],
            highlights: [mid],
            swappedIndices: [mid],
            description: `Match found! ${target} is at index ${mid}.`,
            lineNumber: 11
          });
          return steps;
        }

        if (arr[mid] > target) {
          high = mid - 1;
          steps.push({
            array: [...arr],
            highlights: [low, high],
            swappedIndices: [],
            description: `${arr[mid]} is too large. Narrowing search to the left half.`,
            lineNumber: 14
          });
        } else {
          low = mid + 1;
          steps.push({
            array: [...arr],
            highlights: [low, high],
            swappedIndices: [],
            description: `${arr[mid]} is too small. Narrowing search to the right half.`,
            lineNumber: 17
          });
        }
      }

      return steps;
    }
  },
  {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: 'Algorithms',
    problem: 'Sort an array by repeatedly finding the minimum element from the unsorted part and putting it at the beginning.',
    explanation: `Selection Sort is like picking the smallest person in a line and moving them to the front, one by one.

1. Scan the whole list to find the smallest item.
2. Swap it with the item at the first position.
3. Move to the next position and repeat for the rest of the list.`,
    pythonCode: `def selection_sort(arr):
    n = len(arr)
    for i in range(n):
        # Find the minimum element in remaining
        # unsorted array
        min_idx = i
        for j in range(i + 1, n):
            if arr[min_idx] > arr[j]:
                min_idx = j
                
        # Swap the found minimum element with
        # the first element        
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
    complexity: {
      time: 'O(n²)',
      space: 'O(1)'
    },
    generateSteps: (input: number[]): DryRunStep[] => {
      const steps: DryRunStep[] = [];
      const arr = [...input];
      const n = arr.length;

      for (let i = 0; i < n; i++) {
        let minIdx = i;
        steps.push({
          array: [...arr],
          highlights: [i],
          swappedIndices: [],
          description: `Starting pass ${i+1}. Current position is ${i}. Assume ${arr[i]} is the minimum.`,
          lineNumber: 6
        });

        for (let j = i + 1; j < n; j++) {
          steps.push({
            array: [...arr],
            highlights: [minIdx, j],
            swappedIndices: [],
            description: `Comparing current min (${arr[minIdx]}) with ${arr[j]}.`,
            lineNumber: 8
          });

          if (arr[minIdx] > arr[j]) {
            minIdx = j;
            steps.push({
              array: [...arr],
              highlights: [minIdx],
              swappedIndices: [],
              description: `Found a new minimum: ${arr[minIdx]} at index ${minIdx}.`,
              lineNumber: 9
            });
          }
        }

        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        steps.push({
          array: [...arr],
          highlights: [],
          swappedIndices: [i, minIdx],
          description: `Swapping ${arr[minIdx]} (min) with ${arr[i]} at index ${i}.`,
          lineNumber: 13
        });
      }

      return steps;
    }
  }
];

export const CATEGORIES: Category[] = ['Data Structures', 'Algorithms'];
