public class SingleLinkedList {
    Node head;

    // Menambahkan node di akhir list
    public void insertAtEnd(int data) {
        Node newNode = new Node(data);
        if (head == null) {
            head = newNode;
            return;
        }

        Node current = head;
        while (current.next != null) {
            current = current.next;
        }
        current.next = newNode;
    }

    // Menambahkan node di awal list
    public void insertAtBeginning(int data) {
        Node newNode = new Node(data);
        newNode.next = head;
        head = newNode;
    }

    // Menghapus node berdasarkan nilai data
    public void deleteByValue(int data) {
        if (head == null) return;

        // Jika head berisi nilai yang dicari
        if (head.data == data) {
            head = head.next;
            return;
        }

        Node current = head;
        while (current.next != null && current.next.data != data) {
            current = current.next;
        }

        if (current.next != null) {
            current.next = current.next.next;
        }
    }

    // Menampilkan seluruh isi linked list
    public void display() {
        Node current = head;
        while (current != null) {
            System.out.print(current.data + " ");
            current = current.next;
        }
        System.out.println();
    }

    // Contoh penggunaan
    public static void main(String[] args) {
        SingleLinkedList list = new SingleLinkedList();

        list.insertAtEnd(10);
        list.insertAtEnd(20);
        list.insertAtEnd(30);

        System.out.print("List setelah insertAtEnd: ");
        list.display();

        list.insertAtBeginning(5);
        System.out.print("List setelah insertAtBeginning: ");
        list.display();

        list.deleteByValue(20);
        System.out.print("List setelah deleteByValue(20): ");
        list.display();
    }
}
