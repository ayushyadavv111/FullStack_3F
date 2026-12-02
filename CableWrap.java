import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int m = sc.nextInt();
        char[][] grid = new char[n][m];
        for (int i = 0; i < n; i++) {
            StringBuilder row = new StringBuilder();
            while (row.length() < m) {
                row.append(sc.next());
            }
            for (int j = 0; j < m; j++) {
                grid[i][j] = row.charAt(j);
            }
        }
        int ans = 0;
        for (int i = 0; i < n; i++) {
            int c = 0, r = 0;
            boolean valid = true;
            for (int j = 0; j < m; j++) {
                if (grid[i][j] == '.') {
                    valid = false;
                    break;
                }
                if (grid[i][j] == 'C') c++;
                else if (grid[i][j] == 'R') r++;
            }
            if (valid && r > 0) {
                ans += Math.min(c, r);
            }
        }
        for (int j = 0; j < m; j++) {
            int c = 0, r = 0;
            boolean valid = true;
            for (int i = 0; i < n; i++) {
                if (grid[i][j] == '.') {
                    valid = false;
                    break;
                }
                if (grid[i][j] == 'C') c++;
                else if (grid[i][j] == 'R') r++;
            }
            if (valid && r > 0) {
                ans += Math.min(c, r);
            }
        }
        System.out.println(ans);
        sc.close();
    }
}