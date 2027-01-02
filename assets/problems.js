// Verified dataset: 40 HackerEarth Matrices, Strings & StringBuffer problems with sample & hidden test suites
window.PROBLEMS = [
  {
    "id": "M1",
    "title": "ADD Two Matrixes",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 95",
    "statement": "You are given 4 integers (a, b, c, d) which denote the dimensions of 2 matrices namely Matrix_1 (a x b) and Matrix_2 (c x d). Find out the resultant matrix consisting of the sum of Matrix_1 and Matrix_2. Print -1 if addition is not possible.",
    "input_format": "First line consists of T, number of test cases.\nEach test case contains 4 integers a, b, c, d.\nFollowed by Matrix_1 (a x b elements) and Matrix_2 (c x d elements).",
    "output_format": "Print the addition of Matrix_1 and Matrix_2 if possible, else print -1.",
    "constraints": "1 <= T <= 10\n1 <= a, b, c, d <= 100\n0 <= Matrix_1[i][j], Matrix_2[k][l] <= 10^5",
    "test_cases": [
      {
        "input": "1\n2 2 2 2\n1 1\n1 1\n2 2\n2 2",
        "expected": "3 3\n3 3"
      },
      {
        "input": "1\n2 3 2 2\n1 2 3\n4 5 6\n1 2\n3 4",
        "expected": "-1"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            int a = sc.nextInt(), b = sc.nextInt();\n            int c = sc.nextInt(), d = sc.nextInt();\n            int[][] m1 = new int[a][b];\n            for (int i = 0; i < a; i++)\n                for (int j = 0; j < b; j++)\n                    m1[i][j] = sc.nextInt();\n            int[][] m2 = new int[c][d];\n            for (int i = 0; i < c; i++)\n                for (int j = 0; j < d; j++)\n                    m2[i][j] = sc.nextInt();\n            if (a != c || b != d) {\n                System.out.println(-1);\n            } else {\n                for (int i = 0; i < a; i++) {\n                    StringBuilder sb = new StringBuilder();\n                    for (int j = 0; j < b; j++) {\n                        if (j > 0) sb.append(\" \");\n                        sb.append(m1[i][j] + m2[i][j]);\n                    }\n                    System.out.println(sb);\n                }\n            }\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "2\n1 1 1 1\n0\n0\n2 3 2 4\n1 2 3\n4 5 6\n1 2 3 4\n5 6 7 8",
        "expected": "0\n-1"
      },
      {
        "input": "1\n3 2 3 2\n10 20\n30 40\n50 60\n1 2\n3 4\n5 6",
        "expected": "11 22\n33 44\n55 66"
      }
    ]
  },
  {
    "id": "M2",
    "title": "MULTIPLY Two Matrixes",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 106\u2013107",
    "statement": "You are given 4 integers (a, b, c, d) which denote the dimensions of 2 matrices namely Matrix_1 (a x b) and Matrix_2 (c x d). Find out the resultant matrix consisting of the product of Matrix_1 and Matrix_2. Print -1 if multiplication is not possible.",
    "input_format": "First line consists of T, number of test cases.\nEach test case contains 4 integers a, b, c, d.\nFollowed by Matrix_1 (a x b elements) and Matrix_2 (c x d elements).",
    "output_format": "Print the multiplication of Matrix_1 and Matrix_2 if possible, else print -1.",
    "constraints": "1 <= T <= 10\n1 <= a, b, c, d <= 100",
    "test_cases": [
      {
        "input": "1\n2 3 3 2\n2 -3 4\n53 3 5\n3 3\n5 0\n-3 4",
        "expected": "-21 22\n159 179"
      },
      {
        "input": "1\n2 2 3 2\n1 2\n3 4\n1 2\n3 4\n5 6",
        "expected": "-1"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            int a = sc.nextInt(), b = sc.nextInt();\n            int c = sc.nextInt(), d = sc.nextInt();\n            long[][] m1 = new long[a][b];\n            for (int i = 0; i < a; i++)\n                for (int j = 0; j < b; j++)\n                    m1[i][j] = sc.nextLong();\n            long[][] m2 = new long[c][d];\n            for (int i = 0; i < c; i++)\n                for (int j = 0; j < d; j++)\n                    m2[i][j] = sc.nextLong();\n            if (b != c) {\n                System.out.println(-1);\n            } else {\n                for (int i = 0; i < a; i++) {\n                    StringBuilder sb = new StringBuilder();\n                    for (int j = 0; j < d; j++) {\n                        long sum = 0;\n                        for (int k = 0; k < b; k++) sum += m1[i][k] * m2[k][j];\n                        if (j > 0) sb.append(\" \");\n                        sb.append(sum);\n                    }\n                    System.out.println(sb);\n                }\n            }\n        }\n    }\n}",
    "difficulty": "Medium",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "1\n1 3 3 1\n2 3 4\n5\n6\n7",
        "expected": "56"
      },
      {
        "input": "2\n2 2 2 3\n1 2\n3 4\n5 6 7\n8 9 10\n3 2 3 2\n1 2\n3 4\n5 6\n1 2\n3 4\n5 6",
        "expected": "21 24 27\n47 54 61\n-1"
      }
    ]
  },
  {
    "id": "M3",
    "title": "LOWER SUM OF MATRIX",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 112\u2013113 | Mock PDF \u2014 pg 1\u20132",
    "statement": "You are given an N x N matrix and you have to find the Lower sum of the given matrix. Lower sum is defined as the sum of elements at (i, j) position of matrix where i >= j.",
    "input_format": "First line contains T, number of testcases.\nEach testcase contains N denoting number of rows and columns.\nFollowed by N x N matrix elements.",
    "output_format": "Print the lower sum of given matrix.",
    "constraints": "1 <= T <= 10\n1 <= N <= 10^3\n1 <= matrix_elements <= 10^5",
    "test_cases": [
      {
        "input": "1\n3\n1 2 3\n1 2 3\n1 2 3",
        "expected": "10"
      },
      {
        "input": "1\n2\n5 10\n3 4",
        "expected": "12"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            int n = sc.nextInt();\n            long sum = 0;\n            for (int i = 0; i < n; i++) {\n                for (int j = 0; j < n; j++) {\n                    long val = sc.nextLong();\n                    if (i >= j) sum += val;\n                }\n            }\n            System.out.println(sum);\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "2\n1\n42\n4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16",
        "expected": "42\n100"
      },
      {
        "input": "1\n3\n100000 100000 100000\n100000 100000 100000\n100000 100000 100000",
        "expected": "600000"
      }
    ]
  },
  {
    "id": "M4",
    "title": "UPPER SUM OF MATRIX",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 111\u2013112 | Mock PDF \u2014 pg 4\u20135",
    "statement": "You are given an N x N matrix and you have to find the Upper sum of the given matrix. Upper sum is defined as the sum of elements at (i, j) position of matrix where j >= i.",
    "input_format": "First line contains T, number of testcases.\nEach testcase contains N denoting number of rows and columns.\nFollowed by N x N matrix elements.",
    "output_format": "Print the upper sum of given matrix.",
    "constraints": "1 <= T <= 10\n1 <= N <= 10^3\n1 <= matrix_elements <= 10^5",
    "test_cases": [
      {
        "input": "1\n4\n1840 9594 3396 5519\n8020 1300 2252 781\n5246 8222 9123 1849\n7780 76 4830 1398",
        "expected": "37052"
      },
      {
        "input": "1\n2\n1 2\n3 4",
        "expected": "7"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            int n = sc.nextInt();\n            long sum = 0;\n            for (int i = 0; i < n; i++) {\n                for (int j = 0; j < n; j++) {\n                    long val = sc.nextLong();\n                    if (j >= i) sum += val;\n                }\n            }\n            System.out.println(sum);\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "2\n1\n99\n3\n10 20 30\n40 50 60\n70 80 90",
        "expected": "99\n260"
      },
      {
        "input": "1\n3\n100000 100000 100000\n100000 100000 100000\n100000 100000 100000",
        "expected": "600000"
      }
    ]
  },
  {
    "id": "M5",
    "title": "SUM OF DIAGONALS OF A MATRIX",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 104 | Mock PDF \u2014 pg 3",
    "statement": "You are given a matrix of N x N dimensions. Your task is to find the sum of diagonals of the given matrix (elements where i == j or i + j == N - 1, counted once). Use long to avoid overflow.",
    "input_format": "First line contains T, number of testcases.\nEach testcase contains N denoting number of rows and columns.\nFollowed by N x N matrix elements.",
    "output_format": "Print the sum of matrix_elements that are present in matrix diagonally.",
    "constraints": "1 <= T <= 10\n1 <= N <= 10^3\n1 <= matrix_elements <= 10^5",
    "test_cases": [
      {
        "input": "1\n4\n1 1 1 1\n2 2 2 2\n3 3 3 3\n4 4 4 4",
        "expected": "20"
      },
      {
        "input": "1\n3\n1 1 1\n1 1 1\n1 1 1",
        "expected": "5"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            int n = sc.nextInt();\n            long sum = 0;\n            for (int i = 0; i < n; i++) {\n                for (int j = 0; j < n; j++) {\n                    long val = sc.nextLong();\n                    if (i == j || i + j == n - 1) sum += val;\n                }\n            }\n            System.out.println(sum);\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "2\n1\n7\n2\n1 2\n3 4",
        "expected": "7\n10"
      },
      {
        "input": "1\n5\n1 2 3 4 5\n6 7 8 9 10\n11 12 13 14 15\n16 17 18 19 20\n21 22 23 24 25",
        "expected": "117"
      }
    ]
  },
  {
    "id": "M6",
    "title": "Sum of Diagonal Elements",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 107\u2013108",
    "statement": "You will be given an N x N 2D array. Print the sum of all diagonal elements of the given 2D array.",
    "input_format": "First line of input contains an integer N.\nNext N lines contain N elements in each line denoting elements of array.",
    "output_format": "Print the sum of all diagonal elements of the given array.",
    "constraints": "1 <= N <= 100",
    "test_cases": [
      {
        "input": "4\n1 2 3 4\n4 3 2 1\n7 8 9 6\n6 5 4 3",
        "expected": "36"
      },
      {
        "input": "3\n1 1 1\n1 1 1\n1 1 1",
        "expected": "5"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        long sum = 0;\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                long val = sc.nextLong();\n                if (i == j || i + j == n - 1) sum += val;\n            }\n        }\n        System.out.println(sum);\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "1\n7",
        "expected": "7"
      },
      {
        "input": "2\n1 2\n3 4",
        "expected": "10"
      },
      {
        "input": "5\n1 0 0 0 2\n0 3 0 4 0\n0 0 5 0 0\n0 6 0 7 0\n8 0 0 0 9",
        "expected": "45"
      }
    ]
  },
  {
    "id": "M7",
    "title": "SQUARE MATRIX OR NOT",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 118",
    "statement": "You are given 2 integers N and M denoting the number of rows and columns of a matrix respectively. If rows equal columns then the matrix is a square matrix. Print SQUARE if it is a square matrix, else print -1.",
    "input_format": "First line contains T, number of testcases.\nEach testcase contains N, M.",
    "output_format": "Print SQUARE or -1 accordingly.",
    "constraints": "1 <= T <= 10\n1 <= N, M <= 10^9",
    "test_cases": [
      {
        "input": "2\n6335 6335\n26501 19170",
        "expected": "SQUARE\n-1"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            long n = sc.nextLong(), m = sc.nextLong();\n            System.out.println(n == m ? \"SQUARE\" : \"-1\");\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "3\n1 1\n1000000000 1000000000\n1000000000 999999999",
        "expected": "SQUARE\nSQUARE\n-1"
      },
      {
        "input": "2\n10 20\n50 50",
        "expected": "-1\nSQUARE"
      }
    ]
  },
  {
    "id": "M8",
    "title": "SORT THE MATRIX ELEMENTS",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 99",
    "statement": "You are given an N x M matrix. Sort all the matrix elements into non-decreasing order. Print the final matrix in N x M format.",
    "input_format": "First line contains T, number of testcases.\nEach testcase contains N, M denoting number of rows and columns.\nFollowed by N x M matrix elements.",
    "output_format": "Output the matrix in ascending order in N x M format.",
    "constraints": "1 <= T <= 10\n1 <= N, M <= 10^3\n1 <= matrix_elements <= 10000",
    "test_cases": [
      {
        "input": "1\n3 3\n1 2 3\n3 2 1\n3 1 2",
        "expected": "1 1 1\n2 2 2\n3 3 3"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            int n = sc.nextInt(), m = sc.nextInt();\n            int[] arr = new int[n * m];\n            for (int i = 0; i < n * m; i++) arr[i] = sc.nextInt();\n            Arrays.sort(arr);\n            int idx = 0;\n            for (int i = 0; i < n; i++) {\n                StringBuilder sb = new StringBuilder();\n                for (int j = 0; j < m; j++) {\n                    if (j > 0) sb.append(\" \");\n                    sb.append(arr[idx++]);\n                }\n                System.out.println(sb);\n            }\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "2\n1 4\n9 3 7 1\n2 3\n10000 5 10000\n2 5 1",
        "expected": "1 3 7 9\n1 2 5\n5 10000 10000"
      },
      {
        "input": "1\n2 2\n4 3\n2 1",
        "expected": "1 2\n3 4"
      }
    ]
  },
  {
    "id": "M9",
    "title": "MIGHTY NUMBER OF matrix",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 97\u201398",
    "statement": "You are given an N x M matrix where N and M denote the number of rows and columns respectively. A mighty number is the maximum number that is present on the edge (outer rectangular border) of the matrix. Find the mighty number of the given matrix.",
    "input_format": "First line contains T, number of testcases.\nEach testcase contains N and M.\nFollowed by N x M elements.",
    "output_format": "Print the mighty number of N x M matrix.",
    "constraints": "1 <= T <= 10\n1 <= N, M <= 10^3\n1 <= matrix_elements <= 10^9",
    "test_cases": [
      {
        "input": "1\n3 3\n1 2 3\n4 9 6\n1 2 3",
        "expected": "6"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            int n = sc.nextInt(), m = sc.nextInt();\n            long max = Long.MIN_VALUE;\n            for (int i = 0; i < n; i++) {\n                for (int j = 0; j < m; j++) {\n                    long val = sc.nextLong();\n                    if (i == 0 || i == n - 1 || j == 0 || j == m - 1) {\n                        if (val > max) max = val;\n                    }\n                }\n            }\n            System.out.println(max);\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "2\n1 1\n77\n3 3\n1 2 3\n4 999 6\n7 8 5",
        "expected": "77\n8"
      },
      {
        "input": "1\n2 4\n10 20 30 40\n1000000000 50 60 70",
        "expected": "1000000000"
      }
    ]
  },
  {
    "id": "M10",
    "title": "FRIENDS NUMBERS IN MATRIX",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 110\u2013111",
    "statement": "You are given an N x M matrix denoting number of rows and columns respectively. A number is said to be a Friend if it appears more than once in the matrix. Your task is to find the highest valued friend number in the given matrix. If no friend number exists, output -1.",
    "input_format": "First line contains T, number of testcases.\nEach testcase contains N and M followed by N x M matrix elements.",
    "output_format": "Print the highest valued friend number, or -1 if none exists.",
    "constraints": "1 <= T <= 10\n1 <= N, M <= 10^3\n1 <= matrix_elements <= 1000",
    "test_cases": [
      {
        "input": "1\n3 3\n1 1 2\n2 3 3\n4 5 5",
        "expected": "5"
      },
      {
        "input": "1\n2 2\n1 2\n3 4",
        "expected": "-1"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            int n = sc.nextInt(), m = sc.nextInt();\n            Map<Integer, Integer> freq = new HashMap<>();\n            int ans = -1;\n            for (int i = 0; i < n * m; i++) {\n                int v = sc.nextInt();\n                int c = freq.getOrDefault(v, 0) + 1;\n                freq.put(v, c);\n                if (c >= 2 && v > ans) ans = v;\n            }\n            System.out.println(ans);\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "2\n1 1\n5\n2 3\n3 7 3\n7 3 9",
        "expected": "-1\n7"
      },
      {
        "input": "1\n3 3\n8 8 8\n8 8 8\n8 8 8",
        "expected": "8"
      }
    ]
  },
  {
    "id": "M11",
    "title": "Image Challenge",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 109\u2013110",
    "statement": "Given a binary image (matrix of 0s and 1s), flip the image horizontally (reverse each row), then invert it (replace each 0 with 1 and each 1 with 0).",
    "input_format": "First line contains an integer n, number of rows.\nSecond line contains an integer m, number of columns.\nNext n lines contain m space-separated integers (0 & 1).",
    "output_format": "Print the resulting n x m matrix.",
    "constraints": "1 <= n, m <= 100",
    "test_cases": [
      {
        "input": "3\n3\n0 1 1\n0 1 0\n1 1 1",
        "expected": "0 0 1\n1 0 1\n0 0 0"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt(), m = sc.nextInt();\n        int[][] img = new int[n][m];\n        for (int i = 0; i < n; i++)\n            for (int j = 0; j < m; j++)\n                img[i][j] = sc.nextInt();\n        for (int i = 0; i < n; i++) {\n            StringBuilder sb = new StringBuilder();\n            for (int j = m - 1; j >= 0; j--) {\n                if (j < m - 1) sb.append(\" \");\n                sb.append(img[i][j] == 0 ? 1 : 0);\n            }\n            System.out.println(sb);\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "1\n1\n0",
        "expected": "1"
      },
      {
        "input": "2\n4\n0 1 0 1\n1 1 0 0",
        "expected": "0 1 0 1\n1 1 0 0"
      }
    ]
  },
  {
    "id": "M12",
    "title": "Find the Peaks",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 101\u2013102",
    "statement": "You are given N x M mountains formed in rows and columns. A mountain is considered a peak if it is strictly greater than all of its neighbors (up, down, left, right). Mountains on the border contain 2 or 3 neighbors. Find the total count of peaks.",
    "input_format": "First line contains N, M.\nNext N lines contain M integers each.",
    "output_format": "Print the count of peaks in the given set of mountains.",
    "constraints": "1 <= N, M <= 10^4\n1 <= a[i][j] <= 10^5",
    "test_cases": [
      {
        "input": "5 4\n86 32 33 27\n27 74 28 90\n32 99 84 36\n49 93 77 54\n65 71 43 23",
        "expected": "4"
      },
      {
        "input": "5 4\n93 71 27 26\n70 68 87 41\n38 84 67 38\n27 98 51 11\n55 81 56 44",
        "expected": "3"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt(), m = sc.nextInt();\n        int[][] g = new int[n][m];\n        for (int i = 0; i < n; i++)\n            for (int j = 0; j < m; j++)\n                g[i][j] = sc.nextInt();\n        int count = 0;\n        int[] dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1};\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < m; j++) {\n                boolean peak = true;\n                for (int d = 0; d < 4; d++) {\n                    int nr = i + dr[d], nc = j + dc[d];\n                    if (nr >= 0 && nr < n && nc >= 0 && nc < m && g[i][j] <= g[nr][nc]) {\n                        peak = false;\n                        break;\n                    }\n                }\n                if (peak) count++;\n            }\n        }\n        System.out.println(count);\n    }\n}",
    "difficulty": "Medium",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "1 1\n42",
        "expected": "1"
      },
      {
        "input": "2 2\n5 5\n5 5",
        "expected": "0"
      },
      {
        "input": "3 3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "1"
      }
    ]
  },
  {
    "id": "M13",
    "title": "MATRIX LOGIC",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 100\u2013101",
    "statement": "Given a number N, consider an N x N matrix filled with numbers 1 to N*N in snake (zig-zag) row order: even-indexed rows (0, 2, ...) go left-to-right, and odd-indexed rows (1, 3, ...) go right-to-left. Print the N x N matrix.",
    "input_format": "First line contains T, number of test cases.\nNext T lines contain integer N.",
    "output_format": "Print the N x N matrix with suitable values.",
    "constraints": "1 <= N <= 100",
    "test_cases": [
      {
        "input": "2\n4\n3",
        "expected": "1 2 3 4\n8 7 6 5\n9 10 11 12\n16 15 14 13\n1 2 3\n6 5 4\n7 8 9"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            int n = sc.nextInt();\n            for (int r = 0; r < n; r++) {\n                int start = r * n + 1, end = (r + 1) * n;\n                StringBuilder sb = new StringBuilder();\n                if (r % 2 == 0) {\n                    for (int k = start; k <= end; k++) {\n                        if (k > start) sb.append(\" \");\n                        sb.append(k);\n                    }\n                } else {\n                    for (int k = end; k >= start; k--) {\n                        if (k < end) sb.append(\" \");\n                        sb.append(k);\n                    }\n                }\n                System.out.println(sb);\n            }\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "2\n1\n5",
        "expected": "1\n1 2 3 4 5\n10 9 8 7 6\n11 12 13 14 15\n20 19 18 17 16\n21 22 23 24 25"
      },
      {
        "input": "1\n2",
        "expected": "1 2\n4 3"
      }
    ]
  },
  {
    "id": "M14",
    "title": "Chef and 2-D array",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 116\u2013117",
    "statement": "Your task is to find the minimum sum path from (0, 0) to (N-1, N-1) in the given N x N matrix. Only right or down moves are allowed.",
    "input_format": "First line contains an integer N denoting the size of the square matrix.\nNext N lines consist of N integers each.",
    "output_format": "Output minimum path sum from (0,0) to (N-1, N-1) in a single line.",
    "constraints": "1 <= N <= 1000\n1 <= Ai <= 10^9",
    "test_cases": [
      {
        "input": "5\n2 71 62 10 4\n33 58 35 25 11\n66 12 49 100 17\n78 5 53 2 85\n87 38 12 22 95",
        "expected": "277"
      },
      {
        "input": "5\n42 18468 6335 26501 19170\n15725 11479 29359 26963 24465\n5706 28146 23282 16828 9962\n492 2996 11943 4828 5437\n32392 14605 3903 154 293",
        "expected": "41254"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        long[][] dp = new long[n][n];\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                long val = sc.nextLong();\n                if (i == 0 && j == 0) dp[i][j] = val;\n                else if (i == 0) dp[i][j] = dp[i][j - 1] + val;\n                else if (j == 0) dp[i][j] = dp[i - 1][j] + val;\n                else dp[i][j] = Math.min(dp[i - 1][j], dp[i][j - 1]) + val;\n            }\n        }\n        System.out.println(dp[n - 1][n - 1]);\n    }\n}",
    "difficulty": "Medium",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "1\n7",
        "expected": "7"
      },
      {
        "input": "3\n1 100 100\n1 100 100\n1 1 1",
        "expected": "5"
      },
      {
        "input": "4\n1000000000 1 1 1\n1000000000 1000000000 1000000000 1\n1000000000 1000000000 1000000000 1\n1000000000 1000000000 1000000000 1",
        "expected": "1000000006"
      }
    ]
  },
  {
    "id": "M15",
    "title": "Sudoko Puzzle",
    "topic": "Matrices",
    "source": "HackerEarth Q's.pdf \u2014 pg 58, 114",
    "statement": "Sudoku puzzle contains a 9 x 9 grid. Given a completed solution, check whether it is a valid Sudoku solution (each row, column, and 3 x 3 subgrid contains digits 1\u20139 without repetition).",
    "input_format": "Contains 9 lines and each line contains 9 elements (9 x 9 Matrix).",
    "output_format": "Print True or False.",
    "constraints": "1 <= all values <= 9",
    "test_cases": [
      {
        "input": "1 3 2 5 4 6 9 8 7\n4 6 5 8 7 9 3 2 1\n7 9 8 2 1 3 6 5 4\n9 2 1 4 3 5 8 7 6\n3 5 4 7 6 8 2 1 9\n6 8 7 1 9 2 5 4 3\n5 7 6 9 8 1 4 3 2\n2 4 3 6 5 7 1 9 8\n8 1 9 3 2 4 7 6 5",
        "expected": "True"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int[][] b = new int[9][9];\n        for (int i = 0; i < 9; i++)\n            for (int j = 0; j < 9; j++)\n                b[i][j] = sc.nextInt();\n        boolean valid = true;\n        for (int i = 0; i < 9 && valid; i++) {\n            boolean[] row = new boolean[10], col = new boolean[10];\n            for (int j = 0; j < 9; j++) {\n                int r = b[i][j], c = b[j][i];\n                if (r < 1 || r > 9 || row[r] || c < 1 || c > 9 || col[c]) { valid = false; break; }\n                row[r] = col[c] = true;\n            }\n        }\n        for (int br = 0; br < 9 && valid; br += 3) {\n            for (int bc = 0; bc < 9 && valid; bc += 3) {\n                boolean[] box = new boolean[10];\n                for (int i = 0; i < 3; i++)\n                    for (int j = 0; j < 3; j++) {\n                        int v = b[br + i][bc + j];\n                        if (box[v]) valid = false;\n                        box[v] = true;\n                    }\n            }\n        }\n        System.out.println(valid ? \"True\" : \"False\");\n    }\n}",
    "difficulty": "Medium",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "5 3 4 6 7 8 9 1 2\n6 7 2 1 9 5 3 4 8\n1 9 8 3 4 2 5 6 7\n8 5 9 7 6 1 4 2 3\n4 2 6 8 5 3 7 9 1\n7 1 3 9 2 4 8 5 6\n9 6 1 5 3 7 2 8 4\n2 8 7 4 1 9 6 3 5\n3 4 5 2 8 6 1 7 9",
        "expected": "True"
      },
      {
        "input": "1 2 3 4 5 6 7 8 9\n4 5 6 7 8 9 1 2 3\n7 8 9 1 2 3 4 5 6\n2 3 4 5 6 7 8 9 1\n5 6 7 8 9 1 2 3 4\n8 9 1 2 3 4 5 6 7\n3 4 5 6 7 8 9 1 2\n6 7 8 9 1 2 3 4 5\n9 1 2 3 4 5 6 7 9",
        "expected": "False"
      },
      {
        "input": "1 2 3 4 5 6 7 8 9\n2 3 4 5 6 7 8 9 1\n3 4 5 6 7 8 9 1 2\n4 5 6 7 8 9 1 2 3\n5 6 7 8 9 1 2 3 4\n6 7 8 9 1 2 3 4 5\n7 8 9 1 2 3 4 5 6\n8 9 1 2 3 4 5 6 7\n9 1 2 3 4 5 6 7 8",
        "expected": "False"
      }
    ]
  },
  {
    "id": "M16",
    "title": "FDFS",
    "topic": "Matrices",
    "source": "HackerEarth Mock Questions.pdf \u2014 pg 3",
    "statement": "A theatre has N rows and each row has M seats priced randomly. You have M friends and want them to occupy a complete row together. Calculate the minimum total amount required to watch the movie.",
    "input_format": "First line contains T, number of testcases.\nEach testcase contains N, M denoting number of rows and seats per row.\nFollowed by price of N x M seats.",
    "output_format": "Print the minimum amount required to watch the movie.",
    "constraints": "1 <= T <= 10\n1 <= N, M <= 1000",
    "test_cases": [
      {
        "input": "1\n3 3\n100 200 150\n80 90 100\n120 110 130",
        "expected": "270"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            int n = sc.nextInt(), m = sc.nextInt();\n            long minRow = Long.MAX_VALUE;\n            for (int i = 0; i < n; i++) {\n                long rowSum = 0;\n                for (int j = 0; j < m; j++) rowSum += sc.nextLong();\n                if (rowSum < minRow) minRow = rowSum;\n            }\n            System.out.println(minRow);\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "2\n1 1\n500\n4 2\n100 200\n50 60\n90 20\n75 75",
        "expected": "500\n110"
      },
      {
        "input": "1\n2 4\n10 20 30 40\n5 5 5 5",
        "expected": "20"
      }
    ]
  },
  {
    "id": "M17",
    "title": "SMALLEST BUILDING IN AREA",
    "topic": "Matrices",
    "source": "HackerEarth Mock Questions.pdf \u2014 pg 4",
    "statement": "You are given a city map spanning N x M kilometers containing building heights in matrix format. Find the height of the smallest building inside the city.",
    "input_format": "First line contains T, number of testcases.\nEach testcase contains N, M denoting dimensions.\nFollowed by N x M integers denoting building heights.",
    "output_format": "Print the height of the smallest building.",
    "constraints": "1 <= T <= 10",
    "test_cases": [
      {
        "input": "1\n2 3\n15 8 22\n12 5 19",
        "expected": "5"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            int n = sc.nextInt(), m = sc.nextInt();\n            long min = Long.MAX_VALUE;\n            for (int i = 0; i < n * m; i++) {\n                long v = sc.nextLong();\n                if (v < min) min = v;\n            }\n            System.out.println(min);\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "2\n1 1\n88\n3 2\n19 42\n31 7\n12 2",
        "expected": "88\n2"
      },
      {
        "input": "1\n2 3\n100 99 98\n97 96 1",
        "expected": "1"
      }
    ]
  },
  {
    "id": "S1",
    "title": "Rock, Paper, Scissors",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 7\u20138",
    "statement": "Two players A and B play Rock, Paper, Scissors. Player A chooses a move M ('rock', 'paper', or 'scissors'). Return the winning move for Player B (case-sensitive).",
    "input_format": "A string M representing the move chosen by Player A.",
    "output_format": "Print the winning move for Player B.",
    "constraints": "M is one of 'rock', 'paper', 'scissors'.",
    "test_cases": [
      {
        "input": "rock",
        "expected": "paper"
      },
      {
        "input": "scissors",
        "expected": "rock"
      },
      {
        "input": "paper",
        "expected": "scissors"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String m = sc.next();\n        if (m.equals(\"rock\")) System.out.println(\"paper\");\n        else if (m.equals(\"paper\")) System.out.println(\"scissors\");\n        else if (m.equals(\"scissors\")) System.out.println(\"rock\");\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "rock",
        "expected": "paper"
      },
      {
        "input": "paper",
        "expected": "scissors"
      },
      {
        "input": "scissors",
        "expected": "rock"
      }
    ]
  },
  {
    "id": "S2",
    "title": "File Version",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 11",
    "statement": "You are given a string array S containing file names. A file is valid if it follows the format 'File_X' where X is a positive integer version number. Find and print the latest (maximum) version number among all valid files. Print -1 if no valid file exists.",
    "input_format": "First line: space-separated file names (or N followed by N names; here space-separated file names on line 1, and integer N on line 2).",
    "output_format": "Print the latest version integer, or -1.",
    "constraints": "0 <= N <= 10^4",
    "test_cases": [
      {
        "input": "File_1 File_3 File_2\n3",
        "expected": "3"
      },
      {
        "input": "Doc_1 File_abc Note_2\n3",
        "expected": "-1"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextLine()) { System.out.println(-1); return; }\n        String line = sc.nextLine().trim();\n        if (line.isEmpty()) { System.out.println(-1); return; }\n        String[] files = line.split(\"\\\\s+\");\n        int maxVer = -1;\n        for (String f : files) {\n            if (f.startsWith(\"File_\")) {\n                String num = f.substring(5);\n                if (num.matches(\"\\\\d+\")) {\n                    maxVer = Math.max(maxVer, Integer.parseInt(num));\n                }\n            }\n        }\n        System.out.println(maxVer);\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "File_10 File_2 File_0\n3",
        "expected": "10"
      },
      {
        "input": "File_ File_1a File_7 File_009\n4",
        "expected": "9"
      }
    ]
  },
  {
    "id": "S3",
    "title": "Magical Number",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 12",
    "statement": "Find the count of magical numbers from 1 to N. A number is magical if: convert it to binary string, replace '0' with '1' and '1' with '2', and the sum of digits in the modified string is odd.",
    "input_format": "An integer value N representing the range of numbers.",
    "output_format": "Print the count of magical numbers from 1 to N.",
    "constraints": "1 <= N <= 10^5",
    "test_cases": [
      {
        "input": "5",
        "expected": "2"
      },
      {
        "input": "2",
        "expected": "1"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt(), count = 0;\n        for (int i = 1; i <= n; i++) {\n            String bin = Integer.toBinaryString(i);\n            int sum = 0;\n            for (char c : bin.toCharArray()) sum += (c == '0') ? 1 : 2;\n            if (sum % 2 != 0) count++;\n        }\n        System.out.println(count);\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "1",
        "expected": "0"
      },
      {
        "input": "10",
        "expected": "4"
      },
      {
        "input": "100",
        "expected": "49"
      }
    ]
  },
  {
    "id": "S4",
    "title": "Even Odd",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 19, 45",
    "statement": "Jack has an array A of length N. Label whether each number in the array is 'Even' or 'Odd' in sequence and return the concatenated string.",
    "input_format": "First line: integer N.\nSecond line: N space-separated integers.",
    "output_format": "Print a string with labels 'Even' or 'Odd' in sequence.",
    "constraints": "1 <= N <= 10^5",
    "test_cases": [
      {
        "input": "6\n1 2 3 4 5 6",
        "expected": "OddEvenOddEvenOddEven"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        StringBuffer sb = new StringBuffer();\n        for (int i = 0; i < n; i++) {\n            int x = sc.nextInt();\n            sb.append(x % 2 == 0 ? \"Even\" : \"Odd\");\n        }\n        System.out.println(sb.toString());\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "1\n0",
        "expected": "Even"
      },
      {
        "input": "5\n2 4 6 8 10",
        "expected": "EvenEvenEvenEvenEven"
      },
      {
        "input": "4\n1 3 5 7",
        "expected": "OddOddOddOdd"
      }
    ]
  },
  {
    "id": "S5",
    "title": "Character Count",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 20, 35",
    "statement": "You are given a string S of length N and a lowercase character C. Find how many times character C occurs in string S.",
    "input_format": "Line 1: string S\nLine 2: integer N\nLine 3: character C",
    "output_format": "Print an integer representing the number of occurrences of C in S.",
    "constraints": "All characters are lowercase.",
    "test_cases": [
      {
        "input": "helloworld\n10\nl",
        "expected": "3"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        int n = sc.nextInt();\n        char c = sc.next().charAt(0);\n        int count = 0;\n        for (int i = 0; i < Math.min(n, s.length()); i++) {\n            if (s.charAt(i) == c) count++;\n        }\n        System.out.println(count);\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "mississippi\n11\ns",
        "expected": "4"
      },
      {
        "input": "abcdef\n6\nz",
        "expected": "0"
      }
    ]
  },
  {
    "id": "S6",
    "title": "Poet and Rhymes",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 23\u201324",
    "statement": "Given a word S and a dictionary D of N words, find the word in D that rhymes best with S (longest matching suffix, excluding the exact same word S). If multiple words tie, choose the one with the smallest index. If no rhyming word is found, print 'No Word'.",
    "input_format": "Line 1: string S\nLine 2: integer N\nLine 3: N space-separated lowercase words.",
    "output_format": "Print the best rhyming word or 'No Word'.",
    "constraints": "All words are in lowercase.",
    "test_cases": [
      {
        "input": "cave\n4\ngave rave save brave",
        "expected": "gave"
      },
      {
        "input": "hello\n2\nhello world",
        "expected": "No Word"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        int n = sc.nextInt();\n        String best = \"No Word\";\n        int bestLen = 0;\n        for (int i = 0; i < n; i++) {\n            String w = sc.next();\n            if (w.equals(s)) continue;\n            int a = s.length() - 1, b = w.length() - 1, match = 0;\n            while (a >= 0 && b >= 0 && s.charAt(a) == w.charAt(b)) {\n                match++; a--; b--;\n            }\n            if (match > bestLen) {\n                bestLen = match;\n                best = w;\n            }\n        }\n        System.out.println(best);\n    }\n}",
    "difficulty": "Medium",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "ball\n3\ncall fall tall",
        "expected": "call"
      },
      {
        "input": "testing\n3\nring sing thing",
        "expected": "ring"
      },
      {
        "input": "abc\n2\nabc abc",
        "expected": "No Word"
      }
    ]
  },
  {
    "id": "S7",
    "title": "Maximum Permutation Value",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 25",
    "statement": "Given a string array of length N, remove all vowels (a, e, i, o, u, case-insensitive) from each string and find the maximum permutation count (L! where L is the remaining length, treating all letters as distinct). Return 0 if no permutable characters remain.",
    "input_format": "Line 1: integer N\nLine 2: N space-separated strings.",
    "output_format": "Print the maximum permutation count.",
    "constraints": "Strings contain uppercase and lowercase letters.",
    "test_cases": [
      {
        "input": "3\nhello ccbc aaeiou",
        "expected": "24"
      },
      {
        "input": "2\naeiou AEIOU",
        "expected": "0"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int maxLen = 0;\n        for (int i = 0; i < n; i++) {\n            String s = sc.next().replaceAll(\"[AEIOUaeiou]\", \"\");\n            maxLen = Math.max(maxLen, s.length());\n        }\n        if (maxLen == 0) {\n            System.out.println(0);\n        } else {\n            long fact = 1;\n            for (int i = 2; i <= maxLen; i++) fact *= i;\n            System.out.println(fact);\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "1\nStrength",
        "expected": "5040"
      },
      {
        "input": "3\nAEI aeio bcdfg",
        "expected": "120"
      },
      {
        "input": "2\nProgramming Java",
        "expected": "40320"
      }
    ]
  },
  {
    "id": "S8",
    "title": "Name Entry",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 29",
    "statement": "Given a first name F and a last name L with mixed casing, return a string such that the first name is in lowercase and the last name is in uppercase, separated by a space.",
    "input_format": "Line 1: First name F\nLine 2: Last name L",
    "output_format": "Print 'firstname LASTNAME'.",
    "constraints": "F and L are alphabetic strings.",
    "test_cases": [
      {
        "input": "Rahul\nReddy",
        "expected": "rahul REDDY"
      },
      {
        "input": "AkAsH\nKuMaR",
        "expected": "akash KUMAR"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String f = sc.next();\n        String l = sc.next();\n        System.out.println(f.toLowerCase() + \" \" + l.toUpperCase());\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "JOHN\ndoe",
        "expected": "john DOE"
      },
      {
        "input": "mIXeD\ncAsE",
        "expected": "mixed CASE"
      }
    ]
  },
  {
    "id": "S9",
    "title": "Campus Student Chapter",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 37\u201338",
    "statement": "Mahendra tracks time spent solving problems on 4 websites (geeksforgeeks, codechef, hackerearth, hackerrank). For each test case, given N entries of (website, minutes), sum the minutes per website and print the website with the minimum total time along with its total time.",
    "input_format": "First line: T test cases.\nFor each test case: integer N, followed by N lines of 'website minutes'.",
    "output_format": "For each test case, print 'website min_time'.",
    "constraints": "1 <= T <= 10\n4 <= N <= 5000",
    "test_cases": [
      {
        "input": "2\n4\ngeeksforgeeks 36\ncodechef 34\nhackerearth 48\nhackerrank 38\n7\ngeeksforgeeks 64\nhackerearth 120\nhackerrank 64\ncodechef 16\ncodechef 8\ncodechef 25\ncodechef 1",
        "expected": "codechef 34\ncodechef 50"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            int n = sc.nextInt();\n            Map<String, Long> map = new LinkedHashMap<>();\n            for (int i = 0; i < n; i++) {\n                String site = sc.next();\n                long time = sc.nextLong();\n                map.put(site, map.getOrDefault(site, 0L) + time);\n            }\n            String bestSite = \"\";\n            long bestTime = Long.MAX_VALUE;\n            for (Map.Entry<String, Long> e : map.entrySet()) {\n                if (e.getValue() < bestTime) {\n                    bestTime = e.getValue();\n                    bestSite = e.getKey();\n                }\n            }\n            System.out.println(bestSite + \" \" + bestTime);\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "1\n5\nhackerrank 10\ncodechef 20\nhackerearth 15\ngeeksforgeeks 5\ngeeksforgeeks 25",
        "expected": "hackerrank 10"
      },
      {
        "input": "2\n4\ngeeksforgeeks 10\ncodechef 10\nhackerearth 10\nhackerrank 10\n4\ncodechef 100\nhackerrank 50\nhackerearth 49\ngeeksforgeeks 80",
        "expected": "geeksforgeeks 10\nhackerearth 49"
      }
    ]
  },
  {
    "id": "S10",
    "title": "formLargestNumber",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 43",
    "statement": "Given a list of non-negative integers, rearrange them so that when read side by side they form the largest possible number. Print the rearranged numbers separated by spaces (or a single 0 if all are 0).",
    "input_format": "Line 1: integer N\nLine 2: N space-separated integers.",
    "output_format": "Print the integers in the order that forms the largest number, separated by spaces.",
    "constraints": "1 <= N <= 10^4",
    "test_cases": [
      {
        "input": "5\n101 21 92 97 203",
        "expected": "97 92 21 203 101"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        String[] arr = new String[n];\n        for (int i = 0; i < n; i++) arr[i] = sc.next();\n        Arrays.sort(arr, (a, b) -> (b + a).compareTo(a + b));\n        if (arr[0].equals(\"0\")) {\n            System.out.println(\"0\");\n        } else {\n            System.out.println(String.join(\" \", arr));\n        }\n    }\n}",
    "difficulty": "Medium",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "3\n0 0 0",
        "expected": "0"
      },
      {
        "input": "5\n3 30 34 5 9",
        "expected": "9 5 34 3 30"
      },
      {
        "input": "4\n12 121 9 98",
        "expected": "9 98 12 121"
      }
    ]
  },
  {
    "id": "S11",
    "title": "KBinaryStrings",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 47",
    "statement": "You are given an array of N binary strings and a value k. Print the first k binary strings from the array. If k is negative, print -1. If k is larger than N, print all binary strings.",
    "input_format": "First line: T test cases.\nFor each test case: line 1 has n and k (space-separated), line 2 has n binary strings.",
    "output_format": "For each test case, print the first k binary strings separated by spaces, or -1 if k < 0.",
    "constraints": "1 <= T <= 100",
    "test_cases": [
      {
        "input": "2\n4 2\n001 101 110 111\n4 -1\n001 101 110 111",
        "expected": "001 101\n-1"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            int n = sc.nextInt(), k = sc.nextInt();\n            String[] arr = new String[n];\n            for (int i = 0; i < n; i++) arr[i] = sc.next();\n            if (k < 0) {\n                System.out.println(-1);\n            } else {\n                int limit = Math.min(n, k);\n                StringBuilder sb = new StringBuilder();\n                for (int i = 0; i < limit; i++) {\n                    if (i > 0) sb.append(\" \");\n                    sb.append(arr[i]);\n                }\n                System.out.println(sb);\n            }\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "3\n3 5\n01 10 11\n3 0\n01 10 11\n2 -5\n0 1",
        "expected": "01 10 11\n\n-1"
      },
      {
        "input": "1\n1 1\n1010",
        "expected": "1010"
      }
    ]
  },
  {
    "id": "S12",
    "title": "Mod of Large Numbers",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 49",
    "statement": "Given a very large integer X (up to 100,000 digits) and an integer Y, calculate and print X % Y.",
    "input_format": "First line contains two values: string X and integer Y.",
    "output_format": "Print X % Y.",
    "constraints": "1 <= digits(X) <= 100000\n1 <= Y <= 1000000",
    "test_cases": [
      {
        "input": "23 5",
        "expected": "3"
      },
      {
        "input": "301 20",
        "expected": "1"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String x = sc.next();\n        long y = sc.nextLong();\n        long rem = 0;\n        for (int i = 0; i < x.length(); i++) {\n            rem = (rem * 10 + (x.charAt(i) - '0')) % y;\n        }\n        System.out.println(rem);\n    }\n}",
    "difficulty": "Medium",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "1000000000000000000000000000000 97",
        "expected": "85"
      },
      {
        "input": "999999999999999999999999 9",
        "expected": "0"
      },
      {
        "input": "0 7",
        "expected": "0"
      }
    ]
  },
  {
    "id": "S13",
    "title": "(very easy) Reverse the string",
    "topic": "StringBuffer",
    "source": "HackerEarth Q's.pdf \u2014 pg 51",
    "statement": "Given a string S, print the reverse of it.",
    "input_format": "A single string S.",
    "output_format": "Print the reverse of S.",
    "constraints": "1 <= |S| <= 10^5",
    "test_cases": [
      {
        "input": "hackerearth",
        "expected": "htraerekcah"
      },
      {
        "input": "java",
        "expected": "avaj"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.nextLine();\n        System.out.println(new StringBuffer(s).reverse().toString());\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "racecar",
        "expected": "racecar"
      },
      {
        "input": "OpenJDK 25",
        "expected": "52 KDJnepO"
      }
    ]
  },
  {
    "id": "S14",
    "title": "Limit Consecutive Character Repetition",
    "topic": "StringBuffer",
    "source": "HackerEarth Q's.pdf \u2014 pg 55\u201356",
    "statement": "Given a string S, convert it so that it does not contain more than two consecutive occurrences of the same character. Reduce any run of 3 or more identical characters to 2.",
    "input_format": "Single line containing string S.",
    "output_format": "Print the modified string.",
    "constraints": "1 <= |S| <= 10^5",
    "test_cases": [
      {
        "input": "Abbbcddhsnl",
        "expected": "Abbcddhsnl"
      },
      {
        "input": "Nddddokkkkkevgvvvvvvvv",
        "expected": "Nddokkevgvv"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        StringBuffer sb = new StringBuffer();\n        int count = 0;\n        for (int i = 0; i < s.length(); i++) {\n            if (i > 0 && s.charAt(i) == s.charAt(i - 1)) count++;\n            else count = 1;\n            if (count <= 2) sb.append(s.charAt(i));\n        }\n        System.out.println(sb.toString());\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "aaaaa",
        "expected": "aa"
      },
      {
        "input": "aabbcc",
        "expected": "aabbcc"
      },
      {
        "input": "xxxyyyxxxyyy",
        "expected": "xxyyxxyy"
      }
    ]
  },
  {
    "id": "S15",
    "title": "strongPassword",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 60\u201361",
    "statement": "Check how strong a password is against 6 constraints:\n1. Minimum 6 characters in length\n2. At least one digit\n3. At least one capital letter\n4. At least one small letter\n5. At least one special character (non-alphanumeric, non-space)\n6. No spaces\nPrint the number of constraints satisfied (0 to 6).",
    "input_format": "First line: integer T.\nNext T lines: password string.",
    "output_format": "For each test case, print the number of constraints satisfied.",
    "constraints": "1 <= T <= 100",
    "test_cases": [
      {
        "input": "4\nABCDEFGH\nabcdefgh\n12345678\nP@ss w0rd123",
        "expected": "3\n3\n3\n5"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int T = Integer.parseInt(sc.nextLine().trim());\n        while (T-- > 0) {\n            String p = sc.nextLine();\n            boolean hasDigit = false, hasUpper = false, hasLower = false, hasSpec = false, hasSpace = false;\n            for (char c : p.toCharArray()) {\n                if (Character.isDigit(c)) hasDigit = true;\n                else if (Character.isUpperCase(c)) hasUpper = true;\n                else if (Character.isLowerCase(c)) hasLower = true;\n                else if (c == ' ') hasSpace = true;\n                else hasSpec = true;\n            }\n            int score = 0;\n            if (p.length() >= 6) score++;\n            if (hasDigit) score++;\n            if (hasUpper) score++;\n            if (hasLower) score++;\n            if (hasSpec) score++;\n            if (!hasSpace) score++;\n            System.out.println(score);\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "3\nStr0ng!Pass\nAb1!\na b c",
        "expected": "6\n5\n1"
      },
      {
        "input": "2\n123456\nA1b@",
        "expected": "3\n5"
      }
    ]
  },
  {
    "id": "S16",
    "title": "First Non-Repeated Character",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 64",
    "statement": "Given a string s of lowercase English letters, find the first non-repeating character in it and print its 0-based index. If it does not exist, print -1.",
    "input_format": "A single lowercase string s.",
    "output_format": "Print the 0-based index of the first non-repeating character, or -1.",
    "constraints": "1 <= |s| <= 10^5",
    "test_cases": [
      {
        "input": "learning",
        "expected": "0"
      },
      {
        "input": "lovelearning",
        "expected": "1"
      },
      {
        "input": "aabbcc",
        "expected": "-1"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        int[] freq = new int[26];\n        for (char c : s.toCharArray()) freq[c - 'a']++;\n        int ans = -1;\n        for (int i = 0; i < s.length(); i++) {\n            if (freq[s.charAt(i) - 'a'] == 1) { ans = i; break; }\n        }\n        System.out.println(ans);\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "z",
        "expected": "0"
      },
      {
        "input": "aabbcddeef",
        "expected": "4"
      },
      {
        "input": "abababab",
        "expected": "-1"
      }
    ]
  },
  {
    "id": "S17",
    "title": "Perky College Seat",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 81, 82",
    "statement": "Given X number of A's and Y number of B's, find and print all possible strings that can be formed using them in lexicographic (alphabetical) order, separated by spaces.",
    "input_format": "First line: two integers X and Y.",
    "output_format": "Print all possible strings in lexicographic order separated by spaces.",
    "constraints": "0 <= X <= 10, 0 <= Y <= 10",
    "test_cases": [
      {
        "input": "2 2",
        "expected": "AABB ABAB ABBA BAAB BABA BBAA"
      },
      {
        "input": "1 2",
        "expected": "ABB BAB BBA"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    static List<String> res = new ArrayList<>();\n    static void gen(int x, int y, String cur) {\n        if (x == 0 && y == 0) { res.add(cur); return; }\n        if (x > 0) gen(x - 1, y, cur + \"A\");\n        if (y > 0) gen(x, y - 1, cur + \"B\");\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int x = sc.nextInt(), y = sc.nextInt();\n        gen(x, y, \"\");\n        System.out.println(String.join(\" \", res));\n    }\n}",
    "difficulty": "Medium",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "0 3",
        "expected": "BBB"
      },
      {
        "input": "3 0",
        "expected": "AAA"
      },
      {
        "input": "3 1",
        "expected": "AAAB AABA ABAA BAAA"
      }
    ]
  },
  {
    "id": "S18",
    "title": "VIRAT'S 18",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 83",
    "statement": "Given a string S, calculate the sum of ASCII values of its characters. If the sum is divisible by 18, print 'CONDITION SATISFIED'. Otherwise, let r = sum % 18, and print the lowercase alphabet assigned to min(r, 18 - r) where a=1, b=2, ..., z=26.",
    "input_format": "First line: T test cases.\nNext T lines: T strings.",
    "output_format": "Print 'CONDITION SATISFIED' or the nearest character.",
    "constraints": "1 <= L <= 10^5",
    "test_cases": [
      {
        "input": "2\nNaz\nSruv",
        "expected": "i\nCONDITION SATISFIED"
      },
      {
        "input": "2\nSruv\nNaw",
        "expected": "CONDITION SATISFIED\nf"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            String s = sc.next();\n            int sum = 0;\n            for (char c : s.toCharArray()) sum += c;\n            int r = sum % 18;\n            if (r == 0) System.out.println(\"CONDITION SATISFIED\");\n            else {\n                int m = Math.min(r, 18 - r);\n                System.out.println((char) ('a' + m - 1));\n            }\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "2\nSruv\nNaw",
        "expected": "CONDITION SATISFIED\nf"
      },
      {
        "input": "3\nR\nZZ\nCode",
        "expected": "h\nCONDITION SATISFIED\na"
      }
    ]
  },
  {
    "id": "S19",
    "title": "Magical Stars",
    "topic": "StringBuffer",
    "source": "HackerEarth Q's.pdf \u2014 pg 84\u201385",
    "statement": "You are given a string S containing stars '*'. For each '*', remove the closest non-star character to its left as well as the '*' itself. Print the resulting string after all stars are removed.",
    "input_format": "First line: T test cases.\nNext T lines: string S.",
    "output_format": "Print the resulting string for each test case.",
    "constraints": "1 <= T <= 100\n1 <= |S| <= 1000",
    "test_cases": [
      {
        "input": "1\nDinesh**reddy****",
        "expected": "Diner"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            String s = sc.next();\n            StringBuffer sb = new StringBuffer();\n            for (char c : s.toCharArray()) {\n                if (c == '*') {\n                    if (sb.length() > 0) sb.deleteCharAt(sb.length() - 1);\n                } else {\n                    sb.append(c);\n                }\n            }\n            System.out.println(sb.toString());\n        }\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "3\na*b*c*\n***abc\nleet**cod*e",
        "expected": "\nabc\nlecoe"
      },
      {
        "input": "2\nhello\na**b",
        "expected": "hello\nb"
      }
    ]
  },
  {
    "id": "S20",
    "title": "smallest number generator",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 119",
    "statement": "Given a string containing digits and characters, extract all digits and form the smallest possible number using all of them (no leading zero unless all digits are 0). If no digits exist, print -1.",
    "input_format": "First line: T test cases.\nNext T lines: each contains a string.",
    "output_format": "Print the smallest number, or -1 if no digits exist.",
    "constraints": "1 <= |S| <= 1000",
    "test_cases": [
      {
        "input": "4\nh1xt2\nu8p9g5\n9\na5znr",
        "expected": "12\n589\n9\n5"
      },
      {
        "input": "3\n16h3acker\nhacker\n0hacker000",
        "expected": "136\n-1\n0"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int T = sc.nextInt();\n        while (T-- > 0) {\n            String s = sc.next();\n            List<Character> digits = new ArrayList<>();\n            for (char c : s.toCharArray()) if (Character.isDigit(c)) digits.add(c);\n            if (digits.isEmpty()) { System.out.println(-1); continue; }\n            Collections.sort(digits);\n            int firstNonZero = -1;\n            for (int i = 0; i < digits.size(); i++) {\n                if (digits.get(i) != '0') { firstNonZero = i; break; }\n            }\n            if (firstNonZero == -1) { System.out.println(0); continue; }\n            char tmp = digits.get(0);\n            digits.set(0, digits.get(firstNonZero));\n            digits.set(firstNonZero, tmp);\n            StringBuilder sb = new StringBuilder();\n            for (char c : digits) sb.append(c);\n            System.out.println(sb);\n        }\n    }\n}",
    "difficulty": "Medium",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "3\n9001a\n000\nabc",
        "expected": "1009\n0\n-1"
      },
      {
        "input": "2\nz50301\n9900",
        "expected": "10035\n9009"
      }
    ]
  },
  {
    "id": "S21",
    "title": "LEFT SHIFT",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 120",
    "statement": "Given a string s1 and an integer n, rotate/shift it by n positions (Sample: 'abcde' with 2 -> 'deabc'). Note: n can be greater than string length.",
    "input_format": "String s1 and integer n separated by a space.",
    "output_format": "Print the shifted string.",
    "constraints": "1 <= |s1| <= 1000",
    "test_cases": [
      {
        "input": "abcde 2",
        "expected": "deabc"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        int n = sc.nextInt();\n        int len = s.length();\n        int k = n % len;\n        System.out.println(s.substring(len - k) + s.substring(0, len - k));\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "abcdef 6",
        "expected": "abcdef"
      },
      {
        "input": "hello 12",
        "expected": "lohel"
      },
      {
        "input": "java 0",
        "expected": "java"
      }
    ]
  },
  {
    "id": "S22",
    "title": "(very easy) Crypto Task",
    "topic": "Strings",
    "source": "HackerEarth Q's.pdf \u2014 pg 124",
    "statement": "Convert the given English alphabet to its equivalent decimal position: 'a' or 'A' -> 1, 'b' or 'B' -> 2, ..., 'z' or 'Z' -> 26.",
    "input_format": "A single English alphabet character.",
    "output_format": "Print the equivalent integer (1 to 26).",
    "constraints": "Input is a single uppercase or lowercase letter.",
    "test_cases": [
      {
        "input": "a",
        "expected": "1"
      },
      {
        "input": "Z",
        "expected": "26"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        char c = Character.toLowerCase(sc.next().charAt(0));\n        System.out.println(c - 'a' + 1);\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "M",
        "expected": "13"
      },
      {
        "input": "m",
        "expected": "13"
      },
      {
        "input": "z",
        "expected": "26"
      }
    ]
  },
  {
    "id": "S23",
    "title": "Unique Digits",
    "topic": "Strings",
    "source": "HackerEarth Mock Questions.pdf \u2014 pg 2\u20133",
    "statement": "Given a number N, check whether all the digits in the number are unique. Print 'Yes' if all digits are unique, else 'No'.",
    "input_format": "A single integer N.",
    "output_format": "Print 'Yes' or 'No'.",
    "constraints": "0 <= N <= 10^18",
    "test_cases": [
      {
        "input": "345",
        "expected": "Yes"
      },
      {
        "input": "1020",
        "expected": "No"
      }
    ],
    "solution": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        Set<Character> set = new HashSet<>();\n        boolean unique = true;\n        for (char c : s.toCharArray()) {\n            if (!set.add(c)) { unique = false; break; }\n        }\n        System.out.println(unique ? \"Yes\" : \"No\");\n    }\n}",
    "difficulty": "Easy",
    "time_limit_ms": 2000,
    "hidden_cases": [
      {
        "input": "0",
        "expected": "Yes"
      },
      {
        "input": "9876543210",
        "expected": "Yes"
      },
      {
        "input": "12345678901",
        "expected": "No"
      }
    ]
  }
];
