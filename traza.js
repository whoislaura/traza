(() => {
  // src/articles.mjs
  var article = (id, title, description, links, sections) => ({ id, title, description, links, sections });
  var articles = [
    article(
      "leer-big-o",
      ["Cómo leer Big O", "How to read Big O"],
      ["Entiende qué mide la complejidad y compruébalo con dos búsquedas.", "Understand what complexity measures and check it with two searches."],
      ["linear-search", "binary-search"],
      [
        [["Cuenta operaciones", "Count operations"], ["El tiempo real cambia según el equipo y la implementación. Big O describe cómo crece el trabajo cuando crece la entrada. En búsqueda, una operación útil para observar es comparar un valor con el objetivo.", "Actual time varies by computer and implementation. Big O describes how work grows as input grows. In searching, a useful operation to track is comparing a value with the target."]],
        [["Duplica el tamaño", "Double the input size"], ["En búsqueda lineal, duplicar una lista puede duplicar el número de comparaciones. En búsqueda binaria, duplicarla añade como máximo un nivel al intervalo de búsqueda. Prueba un objetivo que falte para comparar los peores casos.", "In linear search, doubling a list can double the comparison count. In binary search, doubling it adds at most one level to the search. Test a missing target to compare the worst cases."]],
        [["Separa tiempo y memoria", "Separate time and memory"], ["Una implementación puede pasar menos tiempo a cambio de guardar datos auxiliares. La tabla de Traza explica el coste del algoritmo. Las copias que el reproductor usa para mostrar los pasos son un coste adicional del visualizador.", "An implementation can trade extra working memory for less time. Traza’s table describes the algorithm’s cost. The copies the player keeps for stepping are an additional visualization cost."]]
      ]
    ),
    article(
      "ordenar-y-comparar",
      ["Cómo comparar ordenamientos", "How to compare sorting algorithms"],
      ["Prueba la misma lista en Bubble Sort, inserción y mezcla.", "Try the same list with Bubble Sort, insertion sort, and merge sort."],
      ["bubble-sort", "insertion-sort", "merge-sort"],
      [
        [["Cambia el orden inicial", "Change the starting order"], ["Ejecuta los dos primeros algoritmos con una lista ascendente y luego con los mismos valores en orden inverso. En Bubble Sort, una pasada sin cambios permite terminar de inmediato. En inserción, cada valor encuentra su lugar con una sola comparación cuando la lista ya está ordenada.", "Run the first two algorithms on an ascending list, then on the same values in reverse order. Bubble Sort can stop after one pass without a swap. Insertion sort needs one comparison per new value when the list is already sorted."]],
        [["Sigue un valor repetido", "Follow a repeated value"], ["Un ordenamiento estable conserva el orden de aparición de valores iguales. Bubble Sort intercambia solo cuando el valor izquierdo es estrictamente mayor. En una mezcla estable, cuando dos valores empatan, se toma primero el del tramo izquierdo.", "A stable sort preserves the original order of equal values. Bubble Sort swaps only when the left value is strictly larger. In a stable merge, equal values are taken from the left range first."]]
      ]
    ),
    article(
      "recorrer-grafos",
      ["De un vértice a otro", "From one vertex to another"],
      ["Distingue explorar una red, hallar distancias y conectar con menor coste.", "Distinguish exploring a network, finding distances, and connecting it at minimum cost."],
      ["bfs", "dfs", "dijkstra", "kruskal"],
      [
        [["Cercanía por aristas", "Closeness by edge count"], ["BFS visita por capas. Si todas las conexiones cuestan lo mismo, la primera visita a un vértice usa un mínimo de aristas. DFS sigue una rama completa y sirve para examinar conectividad o dependencias.", "BFS visits in layers. When every connection costs the same, the first visit to a vertex uses a minimum number of edges. DFS follows a branch to its end and is useful for examining connectivity or dependencies."]],
        [["Cercanía por peso", "Closeness by weight"], ["En Dijkstra, un camino con más aristas puede ser más corto si sus pesos suman menos. Cambia el peso de una conexión en el ejemplo y observa cuándo cambia el predecesor de un vértice.", "In Dijkstra, a path with more edges can be shorter when its weights add up to less. Change one connection’s weight and watch when a vertex’s predecessor changes."]],
        [["Conectar todos los vértices", "Connect every vertex"], ["Un árbol de expansión mínima minimiza el coste total de las conexiones que mantienen unido un componente. Un camino entre dos nodos de ese árbol puede costar más que el camino mínimo entre esos mismos nodos en el grafo original.", "A minimum spanning tree minimizes the total cost of edges keeping a component connected. A path between two tree vertices can cost more than their shortest path in the original graph."]]
      ]
    ),
    article(
      "elegir-estructura",
      ["Elegir una estructura de datos", "Choosing a data structure"],
      ["Parte de la operación que más vas a repetir.", "Start with the operation you expect to repeat most often."],
      ["linked-list", "circular-queue", "binary-heap", "trie"],
      [
        [["Orden de llegada y prioridad", "Arrival order and priority"], ["Una cola circular extrae primero lo que llegó primero y reutiliza posiciones con índices que vuelven al principio. Un montículo, en cambio, extrae primero el elemento de menor prioridad numérica aunque haya llegado más tarde.", "A circular queue removes the oldest item first and reuses slots by wrapping its indices. A min heap extracts the smallest-priority item first, even if that item arrived later."]],
        [["Elementos enlazados y prefijos", "Linked items and prefixes"], ["Una lista enlazada es útil cuando se recorre en secuencia y se modifica un extremo. Un trie comparte el camino de palabras con letras iniciales en común. La marca de final distingue un prefijo de una palabra completa.", "A linked list is useful when you traverse items in sequence and edit one end. A trie shares paths between words with the same starting letters. Its end marker distinguishes a prefix from a complete word."]]
      ]
    ),
    article(
      "equilibrar-arboles",
      ["Qué cambia al equilibrar un árbol", "What balancing a tree changes"],
      ["Observa por qué la altura importa al buscar claves.", "See why height matters when searching for keys."],
      ["binary-search-tree", "avl-tree", "red-black-tree", "b-plus-tree"],
      [
        [["Inserta claves en orden", "Insert keys in order"], ["Inserta 10, 20, 30 y 40 en un árbol binario de búsqueda. Cada valor se añade a la derecha y la altura crece con el número de claves. Repite las inserciones en un árbol AVL para observar las rotaciones que reducen esa altura.", "Insert 10, 20, 30, and 40 into a binary search tree. Each value is added to the right and height grows with the key count. Repeat the insertions in an AVL tree to watch rotations reduce its height."]],
        [["Cambia el tamaño de los nodos", "Change the size of a node"], ["Los árboles B agrupan varias claves por nodo. Cuando un nodo desborda, el árbol lo divide y añade un separador al padre. En un árbol B+, las hojas conservan los datos y su orden enlazado facilita recorrer un intervalo.", "B-trees group multiple keys in a node. When a node overflows, the tree splits it and adds a separator to its parent. In a B+ tree, leaves retain the data and their linked order makes range scans straightforward."]]
      ]
    ),
    article(
      "huffman-prefijos",
      ["Por qué Huffman usa prefijos", "Why Huffman uses prefixes"],
      ["Sigue la construcción de un código donde cada símbolo tiene una longitud distinta.", "Follow the construction of a code in which symbols can have different lengths."],
      ["huffman"],
      [
        [["Cuenta antes de combinar", "Count before merging"], ["Cuenta las apariciones de cada símbolo. Los de menor frecuencia se unen primero. Cada unión crea un nodo cuyo peso es la suma de los dos hijos y que vuelve a competir con el resto de nodos.", "Count occurrences of each symbol. The least-frequent symbols are merged first. Each merge creates a node whose weight is the sum of its children, which competes again with the remaining nodes."]],
        [["Lee un símbolo hasta la hoja", "Read until you reach a leaf"], ["Cada camino a una hoja se convierte en un código. Al llegar a la hoja puedes emitir ese símbolo y volver a la raíz. Como los códigos solo terminan en hojas, un código no puede ser el prefijo de otro.", "Each path to a leaf becomes a code. Once you reach a leaf, emit that symbol and return to the root. Codes end only at leaves, so no code is a prefix of another."]]
      ]
    )
  ];

  // src/catalog.mjs
  var entry = (id, names, group, level, time, space, description, pseudocode) => ({
    id,
    title: names.split("|"),
    group,
    level,
    time,
    space,
    description: description.split("|"),
    code: pseudocode.split("|").map((text) => text.split(" / "))
  });
  var groups = [
    ["sort", "Ordenamiento", "Sorting"],
    ["search", "Búsqueda", "Searching"],
    ["graph", "Grafos", "Graphs"],
    ["structures", "Estructuras de datos", "Data structures"],
    ["trees", "Árboles avanzados", "Advanced trees"],
    ["other", "Otros", "Other"]
  ];
  var catalog = [
    entry(
      "bubble-sort",
      "Bubble Sort|Bubble Sort",
      "sort",
      0,
      ["O(n)", "O(n²)", "O(n²)"],
      "O(1)",
      "Compara vecinos, intercambia los que están fuera de orden y fija el mayor al final de cada pasada.|Compare neighbors, swap out-of-order pairs, and fix the largest remaining value at the end of each pass.",
      "Repetir sobre el tramo sin ordenar / Comparar cada par de vecinos /   Si el izquierdo es mayor, intercambiar / Fijar el último y salir si nada cambió|Repeat over the unsorted range / Compare each pair of neighbors /   If left is larger, swap the pair / Fix the last value and stop if no swaps"
    ),
    entry(
      "insertion-sort",
      "Ordenamiento por inserción|Insertion Sort",
      "sort",
      0,
      ["O(n)", "O(n²)", "O(n²)"],
      "O(1)",
      "Amplía una sección ordenada colocando el siguiente valor donde corresponde.|Grow a sorted prefix by moving each new value into its correct position.",
      "Tomar el siguiente valor / Comparar con su vecino izquierdo / Moverlo hacia la izquierda si es menor / Extender la sección ordenada|Take the next value / Compare with its left neighbor / Move it left while it is smaller / Extend the sorted prefix"
    ),
    entry(
      "selection-sort",
      "Ordenamiento por selección|Selection Sort",
      "sort",
      0,
      ["O(n²)", "O(n²)", "O(n²)"],
      "O(1)",
      "Busca el menor valor pendiente y colócalo al inicio del tramo sin ordenar.|Find the smallest remaining value and put it at the start of the unsorted range.",
      "Empezar en el primer índice pendiente / Buscar el menor del tramo / Intercambiarlo con el primer índice / Fijar ese índice|Start at the first unsorted index / Scan the range for its minimum / Swap the minimum into that index / Fix that index"
    ),
    entry(
      "quick-sort",
      "Quick Sort|Quick Sort",
      "sort",
      1,
      ["O(n log n)", "O(n log n)", "O(n²)"],
      "O(n)",
      "Usa el último valor como pivote y divide el arreglo en dos tramos que se ordenan recursivamente.|Use the last value as pivot and partition the array into two ranges to sort recursively.",
      "Elegir el último valor como pivote / Comparar cada valor con el pivote / Mover los menores o iguales a la izquierda / Fijar el pivote y ordenar ambos tramos|Pick the last value as pivot / Compare each value with the pivot / Move smaller or equal values left / Fix the pivot and sort both ranges"
    ),
    entry(
      "merge-sort",
      "Ordenamiento por mezcla|Merge Sort",
      "sort",
      1,
      ["O(n log n)", "O(n log n)", "O(n log n)"],
      "O(n)",
      "Divide el arreglo en mitades y combina los tramos ordenados tomando el menor disponible.|Split the array into halves, then merge sorted ranges by picking the smaller available value.",
      "Dividir el tramo y ordenar sus mitades / Comparar los primeros valores pendientes / Mezclar tomando siempre el menor / Devolver el tramo ordenado|Split the range and sort each half / Compare the next values in both halves / Merge by taking the smaller value / Return the sorted range"
    ),
    entry(
      "heap-sort",
      "Ordenamiento por montículo|Heap Sort",
      "sort",
      1,
      ["O(n)", "O(n log n)", "O(n log n)"],
      "O(1)",
      "Construye un montículo máximo, coloca su raíz al final y repara el montículo restante.|Build a max heap, move its root to the end, then repair the remaining heap.",
      "Construir un montículo máximo / Comparar cada padre con sus hijos / Intercambiar y restaurar el montículo / Fijar el máximo al final del tramo|Build a max heap / Compare each parent with its children / Swap and restore the heap / Fix the maximum at the end of the range"
    ),
    entry(
      "radix-sort",
      "Ordenamiento por dígitos|Radix Sort",
      "sort",
      1,
      ["O(d(n + b))", "O(d(n + b))", "O(d(n + b))"],
      "O(n + b)",
      "Agrupa enteros no negativos por dígito, de unidades a centenas. d es el número de dígitos y b la base, 10.|Group nonnegative integers by digit, from least to most significant. d is the digit count and b is base 10.",
      "Recorrer los dígitos desde las unidades / Agrupar valores según el dígito actual / Concatenar los grupos en orden / Devolver el arreglo|Process digits from least significant / Group values using the current digit / Concatenate buckets in order / Return the array"
    ),
    entry(
      "linear-search",
      "Búsqueda lineal|Linear Search",
      "search",
      0,
      ["O(1)", "O(n)", "O(n)"],
      "O(1)",
      "Examina los valores uno a uno hasta encontrar el objetivo o llegar al final.|Inspect values one by one until the target is found or the list ends.",
      "Empezar en el primer índice / Examinar el valor actual / Avanzar al siguiente índice / Devolver la posición o indicar ausencia|Start at the first index / Inspect the current value / Advance to the next index / Return the position or report absence"
    ),
    entry(
      "binary-search",
      "Búsqueda binaria|Binary Search",
      "search",
      0,
      ["O(1)", "O(log n)", "O(log n)"],
      "O(1)",
      "Compara el objetivo con el centro de un arreglo ordenado y descarta la mitad incompatible.|Compare the target with the middle of a sorted array and discard the incompatible half.",
      "Tomar todo el intervalo ordenado / Calcular su índice central / Comparar y conservar la mitad posible / Devolver la posición o indicar ausencia|Start with the full sorted interval / Compute its middle index / Compare and keep the possible half / Return the position or report absence"
    ),
    entry(
      "jump-search",
      "Búsqueda por saltos|Jump Search",
      "search",
      1,
      ["O(1)", "O(√n)", "O(√n)"],
      "O(1)",
      "Salta por bloques de tamaño √n y recorre el primer bloque que puede contener el objetivo.|Jump in blocks of size √n, then scan the first block that can contain the target.",
      "Elegir saltos de tamaño √n / Probar el final de cada bloque / Recorrer el bloque candidato / Devolver la posición o indicar ausencia|Choose jumps of size √n / Probe the end of each block / Scan the candidate block / Return the position or report absence"
    ),
    entry(
      "interpolation-search",
      "Búsqueda por interpolación|Interpolation Search",
      "search",
      1,
      ["O(1)", "O(log log n)*", "O(n)"],
      "O(1)",
      "Estima la posición por el valor de los extremos. El tiempo promedio indicado supone valores uniformemente distribuidos.|Estimate the position using the values at the endpoints. The stated average assumes uniformly distributed values.",
      "Tomar un intervalo ordenado / Estimar índice y examinar el valor / Reducir el intervalo / Devolver la posición o indicar ausencia|Take a sorted interval / Estimate index and inspect its value / Narrow the interval / Return the position or report absence"
    ),
    entry(
      "exponential-search",
      "Búsqueda exponencial|Exponential Search",
      "search",
      1,
      ["O(1)", "O(log n)", "O(log n)"],
      "O(1)",
      "Duplica el límite superior hasta acotar el objetivo y aplica búsqueda binaria en ese tramo.|Double the upper bound until the target is bracketed, then run binary search in that range.",
      "Examinar el primer valor / Duplicar el límite mientras sea menor / Aplicar búsqueda binaria en el tramo / Devolver la posición o indicar ausencia|Inspect the first value / Double the bound while it is smaller / Binary-search the bounded range / Return the position or report absence"
    ),
    entry(
      "fibonacci-search",
      "Búsqueda de Fibonacci|Fibonacci Search",
      "search",
      2,
      ["O(1)", "O(log n)", "O(log n)"],
      "O(1)",
      "Usa números de Fibonacci para elegir posiciones y reducir un intervalo ordenado.|Use Fibonacci numbers to pick positions and shrink a sorted interval.",
      "Calcular un número de Fibonacci ≥ n / Examinar el índice y reducir el bloque / Comprobar el último índice pendiente / Devolver la posición o indicar ausencia|Find a Fibonacci number ≥ n / Probe the index and shrink the block / Check the final remaining index / Return the position or report absence"
    ),
    entry(
      "dfs",
      "Búsqueda en profundidad|Depth-first Search",
      "graph",
      0,
      ["O(V + E)"],
      "O(V + E)",
      "Explora una rama hasta el fondo antes de volver y visitar la siguiente.|Follow one branch as far as possible before returning to explore the next.",
      "Empezar en el vértice de origen / Visitar el vértice actual / Recorrer cada vecino nuevo en profundidad / Devolver el orden de visita|Begin at the source vertex / Visit the current vertex / Recurse into each unvisited neighbor / Return the visit order"
    ),
    entry(
      "bfs",
      "Búsqueda en anchura|Breadth-first Search",
      "graph",
      0,
      ["O(V + E)"],
      "O(V + E)",
      "Usa una cola para visitar primero los vértices más cercanos al origen en número de aristas.|Use a queue to visit vertices in increasing number of edges from the source.",
      "Añadir el origen a una cola / Extraer y visitar el primero / Añadir vecinos aún no descubiertos / Devolver el orden de visita|Enqueue the source / Dequeue and visit the first vertex / Enqueue undiscovered neighbors / Return the visit order"
    ),
    entry(
      "dijkstra",
      "Algoritmo de Dijkstra|Dijkstra’s Algorithm",
      "graph",
      1,
      ["O(V² + E)"],
      "O(V + E)",
      "Calcula distancias mínimas con pesos no negativos. Esta variante selecciona el siguiente vértice con un recorrido lineal.|Compute shortest distances with nonnegative weights. This variant selects the next vertex with a linear scan.",
      "Poner distancia 0 al origen e ∞ al resto / Fijar el vértice pendiente más cercano / Relajar cada arista saliente / Devolver las distancias mínimas|Set source distance to 0 and others to ∞ / Fix the nearest pending vertex / Relax each outgoing edge / Return the shortest distances"
    ),
    entry(
      "topological-sort",
      "Ordenación topológica|Topological Sort",
      "graph",
      1,
      ["O(V + E)"],
      "O(V + E)",
      "Ordena dependencias dirigidas quitando vértices sin aristas entrantes. Un ciclo impide completar el orden.|Order directed dependencies by removing vertices with no incoming edges. A cycle prevents a complete order.",
      "Calcular grados de entrada / Quitar un vértice con grado cero / Reducir el grado de sus vecinos / Devolver el orden o detectar un ciclo|Count incoming edges / Remove a zero-indegree vertex / Decrement indegree of its neighbors / Return the order or detect a cycle"
    ),
    entry(
      "hamiltonian-cycle",
      "Ciclo hamiltoniano|Hamiltonian Cycle",
      "graph",
      2,
      ["O(V!)"],
      "O(V + E)",
      "Prueba caminos que visitan cada vértice una vez y regresan al origen. Retrocede cuando una rama no puede cerrarse.|Try paths that visit each vertex once and return to the source. Backtrack when a branch cannot close.",
      "Iniciar el camino en el origen / Probar un vecino aún no visitado / Retroceder si la rama falla / Comprobar el cierre del ciclo|Start the path at the source / Try an unvisited neighbor / Backtrack if the branch fails / Check whether the path closes"
    ),
    entry(
      "eulerian-cycle",
      "Ciclo euleriano|Eulerian Cycle",
      "graph",
      2,
      ["O(V + E)"],
      "O(V + E)",
      "El método de Hierholzer recorre cada arista de un grafo no dirigido una vez y une los recorridos cerrados.|Hierholzer’s method uses each edge of an undirected graph once and combines closed walks.",
      "Verificar que todos los grados sean pares / Seguir una arista aún no usada / Añadir al circuito al retroceder / Invertir y comprobar todas las aristas|Check that every degree is even / Follow an unused edge / Append a vertex when backtracking / Reverse and verify all edges were used"
    ),
    entry(
      "prim",
      "Algoritmo de Prim|Prim’s Algorithm",
      "graph",
      1,
      ["O(VE + V)"],
      "O(V + E)",
      "Amplía un árbol recorriendo las aristas para hallar la de menor coste que cruza desde el árbol al exterior.|Grow a tree by scanning edges for the least expensive crossing from the tree to the outside.",
      "Elegir un origen por componente / Recorrer las aristas que cruzan el borde / Añadir la de menor peso / Devolver el bosque de coste mínimo|Choose a source in each component / Scan edges crossing the boundary / Add the least-weight edge / Return the minimum spanning forest"
    ),
    entry(
      "kruskal",
      "Algoritmo de Kruskal|Kruskal’s Algorithm",
      "graph",
      1,
      ["O(E log E + V)"],
      "O(V + E)",
      "Ordena las aristas por peso y acepta las que conectan componentes distintos.|Sort edges by weight and accept edges that connect distinct components.",
      "Ordenar las aristas por peso / Examinar la siguiente arista / Unir componentes si no forma ciclo / Devolver el bosque de coste mínimo|Sort edges by weight / Examine the next edge / Join components if it forms no cycle / Return the minimum spanning forest"
    ),
    entry(
      "boruvka",
      "Algoritmo de Borůvka|Borůvka’s Algorithm",
      "graph",
      2,
      ["O(E log V + V)"],
      "O(V + E)",
      "En cada ronda, cada componente propone su arista saliente más barata. Las uniones reducen el número de componentes.|In each round, every component proposes its cheapest outgoing edge. Merges reduce the number of components.",
      "Empezar con un componente por vértice / Buscar la arista saliente mínima de cada uno / Unir los componentes propuestos / Devolver el bosque de coste mínimo|Start with one component per vertex / Find each component’s cheapest outgoing edge / Merge along proposed edges / Return the minimum spanning forest"
    ),
    entry(
      "linked-list",
      "Lista enlazada|Linked List",
      "structures",
      0,
      ["O(1) / O(n)"],
      "O(n)",
      "Cada nodo apunta al siguiente. Añadir o quitar al inicio cuesta O(1), y buscar cuesta O(n).|Each node points to its successor. Inserting or removing the head costs O(1), and searching costs O(n).",
      "Mantener un puntero al primer nodo / Enlazar el nodo nuevo al inicio / Actualizar el inicio al quitarlo / Seguir enlaces al buscar|Keep a pointer to the head / Link a new node at the head / Update the head when removing / Follow links when searching"
    ),
    entry(
      "doubly-linked-list",
      "Lista doblemente enlazada|Doubly Linked List",
      "structures",
      1,
      ["O(1) / O(n)"],
      "O(n)",
      "Cada nodo conserva enlaces al siguiente y al anterior. Editar el inicio cuesta O(1), y buscar en cualquier sentido cuesta O(n).|Each node links to the next and previous node. Editing the head costs O(1), and searching in either direction costs O(n).",
      "Mantener enlaces en ambos sentidos / Enlazar el nodo nuevo al inicio / Reajustar los dos enlaces al quitar / Buscar hacia delante o hacia atrás|Keep links in both directions / Connect a new node at the head / Fix both links when removing / Search forwards or backwards"
    ),
    entry(
      "circular-queue",
      "Cola circular|Circular Queue",
      "structures",
      0,
      ["O(1)"],
      "O(k)",
      "Reutiliza ocho posiciones en un arreglo circular FIFO. Insertar y extraer cuesta O(1) y el espacio depende de la capacidad k.|Reuse eight slots in a circular FIFO array. Enqueue and dequeue cost O(1), and space depends on capacity k.",
      "Reservar k posiciones / Insertar en (inicio + tamaño) módulo k / Extraer en inicio y avanzar módulo k / Conservar el orden FIFO|Allocate k slots / Enqueue at (head + size) modulo k / Dequeue at head and advance modulo k / Preserve FIFO order"
    ),
    entry(
      "trie",
      "Trie de prefijos|Trie",
      "structures",
      1,
      ["O(L)"],
      "O(C)",
      "Las palabras comparten los mismos nodos mientras tengan el mismo prefijo. Insertar y buscar cuesta O(L) esperado para L letras, con O(C) nodos de caracteres.|Words share nodes as long as their prefixes match. Insertion and lookup take expected O(L) for L letters, with O(C) character nodes.",
      "Seguir un enlace por cada letra / Crear el enlace si falta al insertar / Marcar el final de la palabra / Al buscar, verificar esa marca|Follow one link per letter / Create a missing link on insertion / Mark the end of the word / On lookup, check the end marker"
    ),
    entry(
      "binary-heap",
      "Montículo binario|Binary Heap",
      "structures",
      1,
      ["O(log n)"],
      "O(n)",
      "Mantiene el menor valor en la raíz. Consultar el mínimo cuesta O(1); insertar o extraer cuesta O(log n).|Keep the smallest value at the root. Reading the minimum costs O(1); inserting or extracting costs O(log n).",
      "Añadir el valor al final / Subirlo mientras sea menor que su padre / Al extraer, reemplazar raíz y bajar / Conservar el mínimo en la raíz|Append the new value / Bubble it up past larger parents / On extraction, replace root and sift down / Keep the minimum at the root"
    ),
    entry(
      "binary-search-tree",
      "Árbol binario de búsqueda|Binary Search Tree",
      "structures",
      1,
      ["O(h)"],
      "O(n)",
      "Las claves menores quedan a la izquierda y las mayores a la derecha. Insertar, buscar y eliminar cuesta O(h), hasta O(n) en un árbol degenerado.|Smaller keys go left and larger keys go right. Insertion, lookup, and deletion take O(h), up to O(n) in a degenerate tree.",
      "Descender según la comparación de claves / Insertar en la hoja correspondiente / Al quitar, reconectar con el sucesor si aplica / Indicar si se encontró la clave|Descend using key comparisons / Insert at the matching leaf / On deletion, reconnect with the successor when needed / Report whether the key was found"
    ),
    entry(
      "avl-tree",
      "Árbol AVL|AVL Tree",
      "trees",
      2,
      ["O(log n)"],
      "O(n)",
      "Mantiene la diferencia de alturas en −1, 0 o 1 mediante rotaciones. Las inserciones y búsquedas cuestan O(log n).|Keep the height difference at −1, 0, or 1 using rotations. Insertion and lookup take O(log n).",
      "Descender siguiendo comparaciones / Insertar como en un árbol de búsqueda / Actualizar alturas y rotar si hace falta / Devolver el resultado de la operación|Descend by comparing keys / Insert as in a search tree / Update heights and rotate if needed / Return the operation result"
    ),
    entry(
      "red-black-tree",
      "Árbol rojo-negro|Red-Black Tree",
      "trees",
      2,
      ["O(log n)"],
      "O(n)",
      "Esta variante inclina los enlaces rojos a la izquierda; las rotaciones y cambios de color mantienen la altura logarítmica.|This variant leans red links left. Rotations and color flips keep the height logarithmic.",
      "Descender siguiendo comparaciones / Insertar un enlace rojo / Rotar y cambiar colores para equilibrar / Dejar negra la raíz|Descend by comparing keys / Insert a red link / Rotate and flip colors to balance / Make the root black"
    ),
    entry(
      "splay-tree",
      "Árbol splay|Splay Tree",
      "trees",
      2,
      ["O(log n) amort."],
      "O(n)",
      "Las rotaciones acercan a la raíz la clave recién usada. El tiempo amortizado es O(log n) y una operación aislada puede costar O(n).|Rotations bring the recently used key to the root. Amortized time is O(log n), while one operation can cost O(n).",
      "Seguir el camino de búsqueda / Insertar la clave si corresponde / Rotar la clave accedida o la más cercana / Devolver el resultado de la operación|Follow the search path / Insert the key when requested / Rotate the accessed or nearest key to the root / Return the operation result"
    ),
    entry(
      "b-tree",
      "Árbol B|B-Tree",
      "trees",
      2,
      ["O(log n)"],
      "O(n)",
      "Agrupa hasta tres claves por nodo. Al superar el límite, separa el nodo y promueve una clave al padre.|Group up to three keys per node. On overflow, split the node and promote a key into its parent.",
      "Elegir el hijo según las claves separadoras / Insertar la nueva clave en una hoja / Dividir nodos llenos y subir la mediana / Devolver el resultado de la operación|Select the child using separator keys / Insert the new key in a leaf / Split overflowing nodes and promote the median / Return the operation result"
    ),
    entry(
      "b-plus-tree",
      "Árbol B+|B+ Tree",
      "trees",
      2,
      ["O(log n)"],
      "O(n)",
      "Conserva las claves de datos en las hojas enlazadas. Las claves internas guían la búsqueda hacia la hoja correcta.|Keep data keys in linked leaves. Internal keys guide searches toward the correct leaf.",
      "Descender hasta la hoja correspondiente / Insertar en la hoja ordenada / Dividir y copiar o promover separadores / Devolver el resultado de la operación|Descend to the matching leaf / Insert into the sorted leaf / Split and copy or promote separators / Return the operation result"
    ),
    entry(
      "convex-hull",
      "Envolvente convexa|Convex Hull",
      "other",
      2,
      ["O(n log n)"],
      "O(n)",
      "La cadena monótona construye dos bordes y descarta giros que dejarían un entrante en el contorno.|The monotone chain builds two boundaries and discards turns that would dent the outline.",
      "Ordenar los puntos de izquierda a derecha / Quitar el último si el giro no es convexo / Añadir el punto a la cadena actual / Unir las cadenas inferior y superior|Sort points from left to right / Pop the last point for a nonconvex turn / Append the point to the current chain / Join lower and upper chains"
    ),
    entry(
      "huffman",
      "Codificación de Huffman|Huffman Coding",
      "other",
      1,
      ["O(n + k log k + B)"],
      "O(n + k + B)",
      "Construye códigos de prefijo combinando los símbolos menos frecuentes. n es la longitud del mensaje, k los símbolos distintos y B los bits del resultado.|Build prefix codes by merging the least frequent symbols. n is message length, k is the number of distinct symbols, and B is the output bit count.",
      "Contar frecuencias de los símbolos / Extraer los dos nodos de menor peso / Enlazarlos bajo un nodo con su suma / Leer 0 a la izquierda y 1 a la derecha|Count symbol frequencies / Extract the two lowest-weight nodes / Join them under a node with their sum / Read 0 on left edges and 1 on right edges"
    )
  ];
  var byId = Object.fromEntries(catalog.map((item) => [item.id, item]));
  var comparisons = [
    {
      id: "bfs-dfs",
      items: ["bfs", "dfs"],
      title: ["BFS frente a DFS", "BFS vs. DFS"],
      description: ["Observa cómo la cola y la recursión recorren el mismo grafo.", "See how a queue and recursion explore the same graph."]
    },
    {
      id: "avl-red-black",
      items: ["avl-tree", "red-black-tree"],
      title: ["AVL frente a rojo-negro", "AVL vs. Red-Black"],
      description: ["Inserta las mismas claves y compara las dos reglas de equilibrio.", "Insert the same keys and compare the two balancing rules."]
    },
    {
      id: "b-b-plus",
      items: ["b-tree", "b-plus-tree"],
      title: ["Árbol B frente a B+", "B-Tree vs. B+ Tree"],
      description: ["Compara qué claves se promueven y cómo se organizan las hojas.", "Compare which keys are promoted and how the leaves are organized."]
    }
  ];

  // src/algorithms.mjs
  function trace(kind, initial) {
    const frames = [{ kind, data: initial, event: ["ready"], line: -1, tone: "ready" }];
    const push = (data, event, line, tone = "compare") => frames.push({ kind, data, event, line, tone });
    return { frames, push };
  }
  var ascending = (a, b) => a - b;
  var sorted = (values) => values.slice().sort(ascending);
  function sortTrace(id, values) {
    const items = values.map((value, key) => ({ value, key }));
    const { frames, push } = trace("bars", { items: items.slice() });
    let comparisons2 = 0;
    let moves = 0;
    let fixed = [];
    function step(event, line, active = [], tone = "compare", extra = {}) {
      push({ items: items.slice(), active, fixed: fixed.slice(), comparisons: comparisons2, moves, ...extra }, event, line, tone);
    }
    function compare(a, b) {
      comparisons2++;
      step(["compare", a.value, b.value], 1, [a.key, b.key]);
      return a.value - b.value;
    }
    function swap(a, b) {
      if (a === b) return;
      const left = items[a];
      const right = items[b];
      [items[a], items[b]] = [right, left];
      moves++;
      step(["swap", left.value, right.value], 2, [left.key, right.key], "swap");
    }
    function place(index) {
      fixed.push(items[index].key);
      step(["fixed", items[index].value], 3, [], "fixed");
    }
    function quick(lo, hi) {
      if (lo >= hi) {
        if (lo === hi) place(lo);
        return;
      }
      const pivot = items[hi];
      step(["pivot", pivot.value], 0, [pivot.key]);
      let boundary = lo;
      for (let i = lo; i < hi; i++) {
        if (compare(items[i], pivot) <= 0) swap(i, boundary++);
      }
      swap(boundary, hi);
      place(boundary);
      quick(lo, boundary - 1);
      quick(boundary + 1, hi);
    }
    function merge(lo, hi) {
      if (hi - lo < 2) return;
      const mid = Math.floor((lo + hi) / 2);
      step(["split", lo, hi - 1], 0, items.slice(lo, hi).map((item) => item.key));
      merge(lo, mid);
      merge(mid, hi);
      const left = items.slice(lo, mid);
      const right = items.slice(mid, hi);
      const order = [];
      let a = 0;
      let b = 0;
      while (a < left.length && b < right.length) {
        order.push(compare(left[a], right[b]) <= 0 ? left[a++] : right[b++]);
      }
      order.push(...left.slice(a), ...right.slice(b));
      items.splice(lo, order.length, ...order);
      moves += order.length;
      step(["merge", lo, hi - 1], 2, order.map((item) => item.key), "swap");
    }
    function sift(root, size) {
      while (2 * root + 1 < size) {
        let child = 2 * root + 1;
        if (child + 1 < size && compare(items[child + 1], items[child]) > 0) child++;
        if (compare(items[child], items[root]) <= 0) return;
        swap(root, child);
        root = child;
      }
    }
    switch (id) {
      case "bubble-sort":
        for (let end = items.length - 1; end > 0; end--) {
          let changed = false;
          for (let j = 0; j < end; j++) {
            if (compare(items[j], items[j + 1]) > 0) {
              swap(j, j + 1);
              changed = true;
            }
          }
          place(end);
          if (!changed) {
            fixed = items.map((item) => item.key);
            step(["early"], 3, [], "fixed");
            break;
          }
        }
        break;
      case "selection-sort":
        for (let i = 0; i < items.length - 1; i++) {
          let min = i;
          step(["selectMin", i], 0, [items[i].key]);
          for (let j = i + 1; j < items.length; j++) {
            if (compare(items[j], items[min]) < 0) min = j;
          }
          swap(i, min);
          place(i);
        }
        break;
      case "insertion-sort":
        for (let i = 1; i < items.length; i++) {
          const item = items[i];
          step(["insert", item.value], 0, [item.key]);
          let j = i;
          while (j > 0 && compare(items[j - 1], item) > 0) {
            swap(j - 1, j);
            j--;
          }
          step(["prefix", i], 3, items.slice(0, i + 1).map((entry2) => entry2.key), "fixed");
        }
        break;
      case "quick-sort":
        quick(0, items.length - 1);
        break;
      case "merge-sort":
        merge(0, items.length);
        break;
      case "heap-sort":
        step(["heapify"], 0);
        for (let i = Math.floor(items.length / 2) - 1; i >= 0; i--) sift(i, items.length);
        for (let end = items.length - 1; end > 0; end--) {
          swap(0, end);
          place(end);
          sift(0, end);
        }
        break;
      case "radix-sort":
        for (let exp = 1; exp <= Math.max(...values); exp *= 10) {
          const buckets = Array.from({ length: 10 }, () => []);
          step(["radix", exp], 0, [], "compare");
          for (const item of items) {
            const digit = Math.floor(item.value / exp) % 10;
            buckets[digit].push(item);
            step(
              ["bucket", item.value, digit],
              1,
              [item.key],
              "compare",
              { buckets: buckets.map((bucket) => bucket.map((entry2) => entry2.value)) }
            );
          }
          items.splice(0, items.length, ...buckets.flat());
          moves += items.length;
          step(["collect"], 2, [], "swap");
        }
        break;
      default:
        throw new Error("Unknown sorting algorithm");
    }
    fixed = items.map((item) => item.key);
    step(["sorted", items.map((item) => item.value).join(", ")], 3, [], "done");
    return { frames, result: items.map((item) => item.value) };
  }
  function searchTrace(id, values, target) {
    const array = id === "linear-search" ? values.slice() : sorted(values);
    const items = array.map((value, key) => ({ value, key }));
    const { frames, push } = trace("bars", { items, target });
    let comparisons2 = 0;
    function probe(index, range = [0, array.length - 1], line = 1) {
      comparisons2++;
      push({ items, active: [index], range, comparisons: comparisons2, target }, ["probe", index, array[index], target], line);
      return Math.sign(array[index] - target);
    }
    function binary(lo, hi) {
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        const relation = probe(mid, [lo, hi], 2);
        if (relation === 0) return mid;
        if (relation < 0) lo = mid + 1;
        else hi = mid - 1;
      }
      return -1;
    }
    let found = -1;
    const end = array.length - 1;
    switch (id) {
      case "linear-search":
        for (let i = 0; i <= end; i++) {
          if (probe(i) === 0) {
            found = i;
            break;
          }
        }
        break;
      case "binary-search":
        found = binary(0, end);
        break;
      case "jump-search": {
        const block = Math.max(1, Math.floor(Math.sqrt(array.length)));
        let lo = 0;
        let hi = Math.min(block - 1, end);
        while (hi <= end && probe(hi, [lo, hi]) < 0) {
          lo = hi + 1;
          if (lo > end) break;
          hi = Math.min(hi + block, end);
        }
        for (let i = lo; i <= hi; i++) {
          const comparison = probe(i, [lo, hi], 2);
          if (comparison === 0) found = i;
          if (comparison >= 0) break;
        }
        break;
      }
      case "interpolation-search": {
        let lo = 0;
        let hi = end;
        while (lo <= hi && array[lo] <= target && target <= array[hi]) {
          const mid = array[lo] === array[hi] ? lo : lo + Math.floor((target - array[lo]) * (hi - lo) / (array[hi] - array[lo]));
          const relation = probe(mid, [lo, hi]);
          if (relation === 0) {
            found = mid;
            break;
          }
          if (relation < 0) lo = mid + 1;
          else hi = mid - 1;
        }
        break;
      }
      case "exponential-search": {
        const first = probe(0, [0, 0]);
        if (first === 0) {
          found = 0;
        } else if (first < 0) {
          let bound = 1;
          while (bound <= end && probe(bound, [Math.floor(bound / 2), bound]) < 0) bound *= 2;
          found = binary(Math.floor(bound / 2), Math.min(bound, end));
        }
        break;
      }
      case "fibonacci-search": {
        let previous = 0;
        let current = 1;
        let next = 1;
        let offset = -1;
        while (next < array.length) {
          previous = current;
          current = next;
          next = previous + current;
        }
        while (next > 1) {
          const i = Math.min(offset + previous, end);
          const relation = probe(i, [offset + 1, Math.min(offset + next, end)]);
          if (relation === 0) {
            found = i;
            break;
          }
          if (relation < 0) {
            next = current;
            current = previous;
            previous = next - current;
            offset = i;
          } else {
            next = previous;
            current -= previous;
            previous = next - current;
          }
        }
        if (found < 0 && current && offset < end && probe(offset + 1, [offset + 1, end], 2) === 0) {
          found = offset + 1;
        }
        break;
      }
      default:
        throw new Error("Unknown searching algorithm");
    }
    push(
      { items, fixed: found < 0 ? [] : [found], comparisons: comparisons2, target },
      found < 0 ? ["notFound", target] : ["found", target, found],
      3,
      "done"
    );
    return { frames, result: found };
  }
  function unionFind(nodes) {
    const parent = new Map(nodes.map((node) => [node, node]));
    const size = new Map(nodes.map((node) => [node, 1]));
    function find(node) {
      while (parent.get(node) !== node) {
        parent.set(node, parent.get(parent.get(node)));
        node = parent.get(node);
      }
      return node;
    }
    function join(a, b) {
      let u = find(a);
      let v = find(b);
      if (u === v) return false;
      if (size.get(u) < size.get(v)) [u, v] = [v, u];
      parent.set(v, u);
      size.set(u, size.get(u) + size.get(v));
      return true;
    }
    return { find, join };
  }
  function graphTrace(id, graph) {
    const { nodes, edges, directed, start } = graph;
    const neighbors = new Map(nodes.map((node) => [node, []]));
    edges.forEach(({ a, b }, index) => {
      neighbors.get(a).push({ to: b, index });
      if (!directed) neighbors.get(b).push({ to: a, index });
    });
    const { frames, push } = trace("graph", { graph });
    let visited = /* @__PURE__ */ new Set();
    let selected = /* @__PURE__ */ new Set();
    let distances;
    let frontier = [];
    let path = [];
    let result;
    function step(event, line, current = null, edge = null, tone = "compare") {
      push({
        graph,
        visited: [...visited],
        selected: [...selected],
        distances: distances ? { ...distances } : null,
        frontier: frontier.slice(),
        path: path.slice(),
        current,
        edge
      }, event, line, tone);
    }
    if (id === "bfs" || id === "dfs") {
      let explore = function(node) {
        visited.add(node);
        step(["visit", node], 1, node);
        for (const { to, index } of neighbors.get(node)) {
          if (visited.has(to)) continue;
          selected.add(index);
          frontier.push(to);
          step(["discover", to, node], 2, to, index);
          explore(to);
          frontier.pop();
        }
      };
      frontier = [start];
      let head = 0;
      if (id === "dfs") {
        explore(start);
      } else {
        const queue = [start];
        const queued = new Set(queue);
        while (head < queue.length) {
          const node = queue[head++];
          visited.add(node);
          frontier = queue.slice(head);
          step(["visit", node], 1, node);
          for (const { to, index } of neighbors.get(node)) {
            if (queued.has(to)) continue;
            queued.add(to);
            selected.add(index);
            queue.push(to);
            frontier = queue.slice(head);
            step(["discover", to, node], 2, to, index);
          }
        }
      }
      frontier = [];
      result = [...visited];
      step(["order", result.join(" → ")], 3, null, null, "done");
    } else if (id === "dijkstra") {
      distances = Object.fromEntries(nodes.map((node) => [node, node === start ? 0 : Infinity]));
      const parent = {};
      for (let i = 0; i < nodes.length; i++) {
        let node;
        for (const candidate of nodes) {
          if (!visited.has(candidate) && distances[candidate] < (node === void 0 ? Infinity : distances[node])) node = candidate;
        }
        if (node === void 0) break;
        visited.add(node);
        if (parent[node] !== void 0) selected.add(parent[node]);
        step(["nearest", node, distances[node]], 1, node);
        for (const { to, index } of neighbors.get(node)) {
          const next = distances[node] + edges[index].weight;
          if (next < distances[to]) {
            distances[to] = next;
            parent[to] = index;
            step(["relax", to, next], 2, to, index, "swap");
          }
        }
      }
      result = distances;
      step(["distances"], 3, null, null, "done");
    } else if (id === "topological-sort") {
      const degree = Object.fromEntries(nodes.map((node) => [node, 0]));
      for (const { b } of edges) degree[b]++;
      const queue = nodes.filter((node) => degree[node] === 0);
      let head = 0;
      frontier = queue.slice();
      step(["indegree", frontier.join(", ") || "∅"], 0);
      while (head < queue.length) {
        const node = queue[head++];
        frontier = queue.slice(head);
        visited.add(node);
        step(["topoTake", node], 1, node);
        for (const { to, index } of neighbors.get(node)) {
          degree[to]--;
          if (degree[to] === 0) queue.push(to);
          frontier = queue.slice(head);
          selected.add(index);
          step(["topoDegree", to, degree[to]], 2, to, index);
        }
      }
      result = visited.size === nodes.length ? [...visited] : null;
      step(result ? ["order", result.join(" → ")] : ["cycleDetected"], 3, null, null, "done");
    } else if (id === "hamiltonian-cycle") {
      let visit = function(node) {
        if (path.length === nodes.length) {
          const close = neighbors.get(node).find(({ to }) => to === start);
          if (!close) return false;
          selected.add(close.index);
          path.push(start);
          return true;
        }
        for (const { to, index } of neighbors.get(node)) {
          if (visited.has(to)) continue;
          path.push(to);
          visited.add(to);
          selected.add(index);
          step(["tryNode", to], 1, to, index);
          if (visit(to)) return true;
          path.pop();
          visited.delete(to);
          selected.delete(index);
          step(["backtrack", to], 2, node, index);
        }
        return false;
      };
      path = [start];
      visited.add(start);
      result = nodes.length > 2 && visit(start) ? path.slice() : null;
      step(result ? ["cycle", result.join(" → ")] : ["noCycle"], 3, null, null, "done");
    } else if (id === "eulerian-cycle") {
      const odd = nodes.filter((node) => neighbors.get(node).length % 2 !== 0);
      if (odd.length) {
        result = null;
        step(["oddDegree", odd.join(", ")], 0, null, null, "done");
      } else {
        const root = neighbors.get(start).length ? start : nodes.find((node) => neighbors.get(node).length) ?? start;
        frontier = [root];
        const cursors = new Map(nodes.map((node) => [node, 0]));
        while (frontier.length) {
          const node = frontier.at(-1);
          const adjacent = neighbors.get(node);
          let index = cursors.get(node);
          while (index < adjacent.length && selected.has(adjacent[index].index)) index++;
          cursors.set(node, index + 1);
          if (index < adjacent.length) {
            const next = adjacent[index];
            selected.add(next.index);
            frontier.push(next.to);
            step(["follow", node, next.to], 1, next.to, next.index);
          } else {
            path.push(frontier.pop());
            step(["cycleAdd", node], 2, node);
          }
        }
        path.reverse();
        result = selected.size === edges.length ? path.slice() : null;
        step(result ? ["cycle", result.join(" → ")] : ["disconnectedEdges"], 3, null, null, "done");
      }
    } else {
      let take = function(index) {
        const { a, b, weight: weight2 } = edges[index];
        if (!join(a, b)) return false;
        selected.add(index);
        step(["takeEdge", a, b, weight2], 2, b, index, "fixed");
        return true;
      };
      const { find, join } = unionFind(nodes);
      if (id === "prim") {
        for (const root of [start, ...nodes.filter((node) => node !== start)]) {
          if (visited.has(root)) continue;
          visited.add(root);
          step(["component", root], 0, root);
          while (true) {
            let best = -1;
            for (const [i, { a: a2, b: b2, weight: weight2 }] of edges.entries()) {
              if (visited.has(a2) !== visited.has(b2) && (best < 0 || weight2 < edges[best].weight)) best = i;
            }
            if (best < 0) break;
            const { a, b } = edges[best];
            visited.add(a);
            visited.add(b);
            take(best);
          }
        }
      } else if (id === "kruskal") {
        const ordered = edges.map((_, index) => index).sort((a, b) => edges[a].weight - edges[b].weight);
        for (const index of ordered) {
          const { a, b } = edges[index];
          step(["consider", a, b], 1, b, index);
          if (!take(index)) step(["skipEdge", a, b], 2, b, index);
        }
      } else if (id === "boruvka") {
        while (true) {
          const cheapest = /* @__PURE__ */ new Map();
          for (const [index, { a, b, weight: weight2 }] of edges.entries()) {
            const left = find(a);
            const right = find(b);
            if (left === right) continue;
            for (const component of [left, right]) {
              if (!cheapest.has(component) || weight2 < edges[cheapest.get(component)].weight) {
                cheapest.set(component, index);
              }
            }
          }
          if (!cheapest.size) break;
          step(["components", cheapest.size], 1);
          for (const index of cheapest.values()) take(index);
        }
      } else {
        throw new Error("Unknown graph algorithm");
      }
      const indices = [...selected];
      const weight = indices.reduce((sum, index) => sum + edges[index].weight, 0);
      result = { edges: indices, weight, components: nodes.length - indices.length };
      step(["mst", weight, result.components], 3, null, null, "done");
    }
    return { frames, result };
  }

  // src/structures.mjs
  function treeNode(keys, children = [], options = {}) {
    return { keys: Array.isArray(keys) ? keys : [keys], children, ...options };
  }
  function linearTrace(id, operations) {
    const circular = id === "circular-queue";
    const doubly = id === "doubly-linked-list";
    const capacity = 8;
    const slots = circular ? Array(capacity).fill(null) : [];
    let head = 0;
    let size = 0;
    let next = null;
    let match = null;
    function snapshot() {
      const values2 = [];
      for (let node = next; node; node = node.next) values2.push(node.value);
      return { slots: circular ? slots.slice() : values2, head, size, circular, doubly, match };
    }
    const { frames, push } = trace("sequence", snapshot());
    for (const { op, value } of operations) {
      match = null;
      if (circular) {
        if (op === "add") {
          if (size === capacity) {
            push(snapshot(), ["queueFull", capacity], 1);
            continue;
          }
          const index = (head + size) % capacity;
          slots[index] = value;
          size++;
          match = index;
          push(snapshot(), ["enqueue", value, index], 1, "swap");
        } else if (size) {
          const removed = slots[head];
          slots[head] = null;
          head = (head + 1) % capacity;
          size--;
          push(snapshot(), ["dequeue", removed, head], 2, "fixed");
        } else {
          push(snapshot(), ["empty"], 2);
        }
      } else if (op === "add") {
        const newNode = { value, next, prev: null };
        if (doubly && next) next.prev = newNode;
        next = newNode;
        size++;
        match = 0;
        push(snapshot(), ["prepend", value], 1, "swap");
      } else if (op === "remove") {
        if (!next) {
          push(snapshot(), ["empty"], 2);
          continue;
        }
        const removed = next;
        next = next.next;
        if (doubly && next) next.prev = null;
        size--;
        push(snapshot(), ["removeHead", removed.value], 2, "fixed");
      } else {
        let node = next;
        let index = 0;
        if (doubly && op === "back") {
          if (node) while (node.next) node = node.next;
          index = size - 1;
        }
        while (node && node.value !== value) {
          match = index;
          push(snapshot(), ["inspect", node.value], 3);
          node = op === "back" ? node.prev : node.next;
          index += op === "back" ? -1 : 1;
        }
        match = node ? index : null;
        push(snapshot(), node ? ["found", value, index] : ["notFound", value], 3, "fixed");
      }
    }
    const final = snapshot();
    const values = circular ? Array.from({ length: size }, (_, offset) => slots[(head + offset) % capacity]) : final.slots;
    push(final, ["size", size], 3, "done");
    return { frames, result: values };
  }
  function heapInsert(heap, value, less, change = () => {
  }) {
    heap.push(value);
    change(heap.length - 1);
    let i = heap.length - 1;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (!less(heap[i], heap[parent])) break;
      [heap[i], heap[parent]] = [heap[parent], heap[i]];
      change(parent, i);
      i = parent;
    }
  }
  function heapExtract(heap, less, change = () => {
  }) {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length === 0) return top;
    heap[0] = last;
    change(0);
    let root = 0;
    while (root * 2 + 1 < heap.length) {
      let child = root * 2 + 1;
      if (child + 1 < heap.length && less(heap[child + 1], heap[child])) child++;
      if (!less(heap[child], heap[root])) break;
      [heap[child], heap[root]] = [heap[root], heap[child]];
      change(root, child);
      root = child;
    }
    return top;
  }
  function heapTrace(operations) {
    const heap = [];
    const { frames, push } = trace("tree", { roots: [] });
    const less = (a, b) => a < b;
    function node(index) {
      if (index >= heap.length) return null;
      return treeNode(heap[index], [node(index * 2 + 1), node(index * 2 + 2)]);
    }
    function step(event, line, index, tone = "compare") {
      push(
        { roots: heap.length ? [node(0)] : [], active: index === void 0 ? [] : [heap[index]], list: heap.slice() },
        event,
        line,
        tone
      );
    }
    for (const { op, value } of operations) {
      if (op === "add") {
        heapInsert(heap, value, less, (i, j) => {
          step(j === void 0 ? ["heapAdd", value] : ["heapUp", heap[i]], j === void 0 ? 0 : 1, i, "swap");
        });
      } else if (heap.length) {
        const top = heap[0];
        heapExtract(heap, less, (i, j) => {
          step(j === void 0 ? ["heapReplace", heap[i]] : ["heapDown", heap[i]], 2, i, "swap");
        });
        step(["heapRemove", top], 2, void 0, "fixed");
      } else {
        step(["empty"], 2);
      }
    }
    step(["size", heap.length], 3, void 0, "done");
    return { frames, result: heap.slice() };
  }
  function trieTrace(operations) {
    const root = { value: "∅", next: /* @__PURE__ */ new Map(), word: false };
    const words = /* @__PURE__ */ new Set();
    const { frames, push } = trace("tree", { roots: [treeNode("∅")] });
    let index = 0;
    root.id = index++;
    function snapshot(node) {
      return treeNode(node.value, [...node.next.values()].map(snapshot), { id: node.id, fixed: node.word });
    }
    function step(event, line, node, tone = "compare") {
      push({ roots: [snapshot(root)], activeIds: node ? [node.id] : [], list: [...words] }, event, line, tone);
    }
    for (const { op, value } of operations) {
      let node = root;
      for (const letter of value) {
        if (node.next.has(letter)) {
          node = node.next.get(letter);
          step(["trieFollow", letter], 0, node);
        } else if (op === "add") {
          const next = { value: letter, next: /* @__PURE__ */ new Map(), word: false, id: index++ };
          node.next.set(letter, next);
          node = next;
          step(["trieCreate", letter], 1, node, "swap");
        } else {
          node = null;
          break;
        }
      }
      if (op === "add") {
        node.word = true;
        words.add(value);
        step(["trieStore", value], 2, node, "fixed");
      } else {
        step([node?.word ? "trieFound" : "notFound", value], 3, node, "fixed");
      }
    }
    step(["size", words.size], 3, null, "done");
    return { frames, result: [...words] };
  }
  var height = (node) => node?.height ?? 0;
  function update(node) {
    node.height = 1 + Math.max(height(node.left), height(node.right));
    return node;
  }
  function rotateLeft(node) {
    const right = node.right;
    node.right = right.left;
    right.left = update(node);
    return update(right);
  }
  function rotateRight(node) {
    const left = node.left;
    node.left = left.right;
    left.right = update(node);
    return update(left);
  }
  function red(node) {
    return node?.red === true;
  }
  function rotateColor(node, rotation) {
    const next = rotation(node);
    next.red = node.red;
    node.red = true;
    return next;
  }
  function binaryTreeTrace(id, operations) {
    let root = null;
    let change = [];
    const values = /* @__PURE__ */ new Set();
    const { frames, push } = trace("tree", { roots: [] });
    const avl = id === "avl-tree";
    const rb = id === "red-black-tree";
    const splaying = id === "splay-tree";
    function snapshot(node) {
      return node ? treeNode(
        node.value,
        [snapshot(node.left), snapshot(node.right)],
        { color: rb && node.red ? "red" : null, balance: avl ? height(node.left) - height(node.right) : null }
      ) : null;
    }
    function step(event, line, value, tone = "compare") {
      push({ roots: root ? [snapshot(root)] : [], active: value === void 0 ? [] : [value] }, event, line, tone);
    }
    function visit(value) {
      let node = root;
      while (node) {
        step(["inspect", node.value], 0, node.value);
        if (node.value === value) return true;
        node = value < node.value ? node.left : node.right;
      }
      return false;
    }
    function insert(node, value) {
      if (!node) return { value, left: null, right: null, height: 1, red: rb };
      if (value < node.value) node.left = insert(node.left, value);
      else node.right = insert(node.right, value);
      update(node);
      if (avl) {
        const balance = height(node.left) - height(node.right);
        if (balance > 1) {
          if (value > node.left.value) node.left = rotateLeft(node.left);
          change.push(["rotateRight", node.value]);
          return rotateRight(node);
        }
        if (balance < -1) {
          if (value < node.right.value) node.right = rotateRight(node.right);
          change.push(["rotateLeft", node.value]);
          return rotateLeft(node);
        }
      }
      if (rb) {
        if (red(node.right) && !red(node.left)) {
          change.push(["rotateLeft", node.value]);
          node = rotateColor(node, rotateLeft);
        }
        if (red(node.left) && red(node.left.left)) {
          change.push(["rotateRight", node.value]);
          node = rotateColor(node, rotateRight);
        }
        if (red(node.left) && red(node.right)) {
          node.red = !node.red;
          node.left.red = !node.left.red;
          node.right.red = !node.right.red;
          change.push(["flipColors", node.value]);
        }
      }
      return node;
    }
    function splay(node, value) {
      if (!node || node.value === value) return node;
      if (value < node.value) {
        if (!node.left) return node;
        if (value < node.left.value) {
          node.left.left = splay(node.left.left, value);
          node = rotateRight(node);
        } else if (value > node.left.value) {
          node.left.right = splay(node.left.right, value);
          if (node.left.right) node.left = rotateLeft(node.left);
        }
        return node.left ? rotateRight(node) : node;
      }
      if (!node.right) return node;
      if (value > node.right.value) {
        node.right.right = splay(node.right.right, value);
        node = rotateLeft(node);
      } else if (value < node.right.value) {
        node.right.left = splay(node.right.left, value);
        if (node.right.left) node.right = rotateRight(node.right);
      }
      return node.right ? rotateLeft(node) : node;
    }
    function remove(node, value) {
      if (value < node.value) node.left = remove(node.left, value);
      else if (value > node.value) node.right = remove(node.right, value);
      else {
        if (!node.left) return node.right;
        if (!node.right) return node.left;
        let successor = node.right;
        while (successor.left) successor = successor.left;
        node.value = successor.value;
        node.right = remove(node.right, successor.value);
      }
      return update(node);
    }
    for (const { op, value } of operations) {
      const exists = visit(value);
      change = [];
      if (op === "add" && !exists) {
        root = insert(root, value);
        values.add(value);
        if (rb) root.red = false;
        if (splaying) root = splay(root, value);
        step(["treeAdd", value], 1, value, "swap");
        for (const event of change) step(event, 2, value, "swap");
        if (splaying) step(["splay", root.value], 2, root.value, "fixed");
      } else if (op === "remove" && exists) {
        root = remove(root, value);
        values.delete(value);
        step(["treeRemove", value], 2, void 0, "fixed");
      } else if (op === "find") {
        if (splaying && root) {
          root = splay(root, value);
          step(["splay", root.value], 2, root.value, "swap");
        }
        step([exists ? "trieFound" : "notFound", value], 3, exists ? value : void 0, "fixed");
      } else {
        step([exists ? "duplicate" : "notFound", value], 3, exists ? value : void 0);
      }
    }
    step(["size", values.size], 3, void 0, "done");
    return { frames, result: { keys: [...values].sort((a, b) => a - b), root: snapshot(root) } };
  }
  function multiwayTrace(id, operations) {
    const plus = id === "b-plus-tree";
    let root = { keys: [], children: [] };
    const values = /* @__PURE__ */ new Set();
    const { frames, push } = trace("tree", { roots: [] });
    function snapshot(node) {
      return treeNode(node.keys.slice(), node.children.map(snapshot), { fixed: plus && node.children.length === 0 });
    }
    function step(event, line, key, tone = "compare") {
      push(
        { roots: root.keys.length ? [snapshot(root)] : [], active: key === void 0 ? [] : [key], linkedLeaves: plus },
        event,
        line,
        tone
      );
    }
    function position2(node, value, leaf = false) {
      const index = node.keys.findIndex((key) => plus && !leaf ? key > value : key >= value);
      return index === -1 ? node.keys.length : index;
    }
    function insert(node, value, splits) {
      const leaf = node.children.length === 0;
      const i = position2(node, value, leaf);
      if (leaf) {
        node.keys.splice(i, 0, value);
      } else {
        const sibling = insert(node.children[i], value, splits);
        if (sibling) {
          node.keys.splice(i, 0, sibling.key);
          node.children.splice(i + 1, 0, sibling.right);
        }
      }
      if (node.keys.length <= 3) return null;
      const mid = Math.floor(node.keys.length / 2);
      const key = node.keys[mid];
      const right = { keys: node.keys.splice(plus && leaf ? mid : mid + 1), children: node.children.splice(mid + 1) };
      if (plus && leaf) {
        right.next = node.next;
        node.next = right;
      }
      if (!plus || !leaf) node.keys.pop();
      splits.push(key);
      return { key, right };
    }
    for (const { op, value } of operations) {
      let node = root;
      let exists = false;
      while (node?.keys.length) {
        step(["inspectPage", node.keys.join(" · ")], 0, node.keys[0]);
        const leaf = node.children.length === 0;
        if ((!plus || leaf) && node.keys.includes(value)) {
          exists = true;
          break;
        }
        node = node.children[position2(node, value)] ?? null;
      }
      if (op === "add" && !exists) {
        const splits = [];
        const sibling = insert(root, value, splits);
        if (sibling) root = { keys: [sibling.key], children: [root, sibling.right] };
        values.add(value);
        step(["treeAdd", value], 1, value, "swap");
        for (const key of splits) step(["splitPage", key], 2, key, "swap");
      } else if (op === "find") {
        step([exists ? "trieFound" : "notFound", value], 3, exists ? value : void 0, "fixed");
      } else {
        step(["duplicate", value], 3, value);
      }
    }
    step(["size", values.size], 3, void 0, "done");
    const leafOrder = [];
    if (plus) {
      let leaf = root;
      while (leaf.children.length) leaf = leaf.children[0];
      for (; leaf; leaf = leaf.next) leafOrder.push(...leaf.keys);
    }
    return { frames, result: { keys: [...values].sort((a, b) => a - b), root: snapshot(root), leafOrder } };
  }
  function hullTrace(points) {
    const sorted2 = [...new Map(points.map((point) => [point.join(","), point])).values()].sort(([x, y], [u, v]) => x - u || y - v);
    const { frames, push } = trace("points", { points: sorted2, path: [] });
    const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    function chain(order, other) {
      const path = [];
      for (const point of order) {
        while (path.length > 1 && turn(path.at(-2), path.at(-1), point) <= 0) {
          const removed = path.pop();
          push({ points: sorted2, path: other.concat(path), active: removed }, ["hullPop", removed.join(", ")], 1);
        }
        path.push(point);
        push({ points: sorted2, path: other.concat(path), active: point }, ["hullAdd", point.join(", ")], 2, "swap");
      }
      return path;
    }
    const lower = chain(sorted2, []);
    const upper = chain(sorted2.slice().reverse(), lower.slice(0, -1));
    const result = sorted2.length < 2 ? sorted2 : lower.slice(0, -1).concat(upper.slice(0, -1));
    push({ points: sorted2, path: result, closed: true }, ["hullDone", result.length], 3, "done");
    return { frames, result };
  }
  function huffmanTrace(text) {
    const frequencies = /* @__PURE__ */ new Map();
    for (const letter of text) frequencies.set(letter, (frequencies.get(letter) ?? 0) + 1);
    const { frames, push } = trace("tree", { roots: [], table: [...frequencies] });
    let serial = 0;
    const heap = [];
    const less = (a, b) => a.weight < b.weight || a.weight === b.weight && a.id < b.id;
    for (const [letter, weight] of frequencies) heapInsert(heap, { letter, weight, id: serial++ }, less);
    function snapshot(node) {
      const label2 = node.letter === " " ? "␣" : node.letter;
      return treeNode(
        label2 === void 0 ? String(node.weight) : label2,
        node.children?.map(snapshot) ?? [],
        { id: node.id, note: label2 === void 0 ? null : node.weight, bits: true }
      );
    }
    function step(event, line, tone = "compare", table = [...frequencies]) {
      push({ roots: heap.slice().sort((a, b) => a.weight - b.weight).map(snapshot), table }, event, line, tone);
    }
    step(["frequencies", frequencies.size], 0);
    while (heap.length > 1) {
      const left = heapExtract(heap, less);
      const right = heapExtract(heap, less);
      const parent = { weight: left.weight + right.weight, children: [left, right], id: serial++ };
      heapInsert(heap, parent, less);
      step(["combine", left.weight, right.weight, parent.weight], 2, "swap");
    }
    const codes = /* @__PURE__ */ new Map();
    function walk(node, prefix) {
      if (node.letter !== void 0) codes.set(node.letter, prefix || "0");
      else {
        walk(node.children[0], prefix + "0");
        walk(node.children[1], prefix + "1");
      }
    }
    walk(heap[0], "");
    const encoded = [...text].map((letter) => codes.get(letter)).join("");
    step(["huffmanDone", encoded.length], 3, "done", [...codes]);
    return { frames, result: { codes: Object.fromEntries(codes), encoded } };
  }

  // src/inputs.mjs
  var arrayExample = "64, 32, 85, 47, 72, 24, 93, 55";
  var treeExample = "+ 40\n+ 20\n+ 10\n+ 60\n+ 50\n+ 70\n+ 30\n? 50";
  var graphBase = { nodes: "A, B, C, D, E, F", edges: "A B\nA C\nB D\nB E\nC E\nD F\nE F", source: "A", directed: false };
  var weighted = "A B 4\nA C 2\nB C 1\nB D 5\nC D 8\nC E 10\nD E 2\nD F 6\nE F 3";
  var mstIds = /* @__PURE__ */ new Set(["prim", "kruskal", "boruvka"]);
  var weightedIds = /* @__PURE__ */ new Set(["dijkstra", ...mstIds]);
  var directedIds = /* @__PURE__ */ new Set(["dfs", "bfs", "dijkstra", "hamiltonian-cycle"]);
  var sequenceIds = /* @__PURE__ */ new Set(["linked-list", "doubly-linked-list", "circular-queue"]);
  function example(item) {
    if (item.group === "sort") return { values: arrayExample };
    if (item.group === "search") return { values: arrayExample, target: "72" };
    if (item.group === "graph") {
      return {
        ...graphBase,
        edges: weightedIds.has(item.id) ? weighted : ["eulerian-cycle", "hamiltonian-cycle"].includes(item.id) ? "A B\nB C\nC D\nD E\nE F\nF A" : graphBase.edges,
        directed: item.id === "topological-sort"
      };
    }
    switch (item.id) {
      case "linked-list":
      case "doubly-linked-list":
        return { operations: "+ 12\n+ 24\n+ 8\n+ 34\n? 12\n-" };
      case "binary-heap":
        return { operations: "+ 44\n+ 12\n+ 30\n+ 8\n+ 27\n+ 19\n-" };
      case "circular-queue":
        return { operations: "+ 12\n+ 24\n+ 8\n+ 34\n-\n-\n+ 19\n+ 25\n+ 42\n+ 7\n+ 18" };
      case "binary-search-tree":
        return { operations: treeExample + "\n- 40" };
      case "trie":
        return { operations: "+ sol\n+ solo\n+ sola\n+ sal\n? solo\n? son" };
      case "convex-hull":
        return { points: "10 24\n22 72\n35 44\n50 89\n63 24\n72 60\n92 36\n83 79\n36 15" };
      case "huffman":
        return { text: "BANANA BANDANA" };
      default:
        return { operations: treeExample };
    }
  }
  function message(key, ...args) {
    throw { key, args };
  }
  function tokens(text) {
    return text.trim().split(/[\s,;]+/u).filter(Boolean);
  }
  function integer(value) {
    return /^\d{1,3}$/.test(value);
  }
  function rows(text) {
    return text.trim().split(/[;\n]+/u).map((line) => line.trim()).filter(Boolean);
  }
  function readGraph(item, raw) {
    const nodes = tokens(raw.nodes.toUpperCase());
    const max = item.id === "hamiltonian-cycle" ? 7 : 9;
    if (nodes.length < 2 || nodes.length > max || new Set(nodes).size !== nodes.length || nodes.some((node) => !/^[A-Z0-9]{1,3}$/.test(node))) message("errorNodes", max);
    const directed = item.id === "topological-sort" || directedIds.has(item.id) && raw.directed;
    const source = raw.source.trim().toUpperCase();
    const start = needsSource(item) ? source : nodes[0];
    if (!nodes.includes(start)) message("errorSource");
    const lines = rows(raw.edges.toUpperCase());
    if (lines.length > 28) message("errorEdgeCount");
    const used = /* @__PURE__ */ new Set();
    const edges = lines.map((line, index) => {
      const [a, b, weight, ...extra] = tokens(line);
      const hasWeights = weightedIds.has(item.id);
      if (!nodes.includes(a) || !nodes.includes(b) || a === b || extra.length || (hasWeights ? !integer(weight) : weight !== void 0)) message("errorEdge", index + 1);
      const key = (directed ? [a, b] : [a, b].sort()).join(" ");
      if (used.has(key)) message("errorDuplicateEdge", index + 1);
      used.add(key);
      return { a, b, weight: hasWeights ? Number(weight) : 1 };
    });
    return { nodes, edges, start, directed, weighted: weightedIds.has(item.id) };
  }
  function readOperations(item, raw) {
    const lines = rows(raw.operations);
    if (lines.length < 1 || lines.length > 18) message("errorOperations");
    return lines.map((line, index) => {
      const [, symbol, input] = /^([+?\-~])\s*(.*?)\s*$/u.exec(line.replace(/^−/u, "-")) ?? [];
      const value = input?.trim();
      const word = item.id === "trie";
      const plainRemove = sequenceIds.has(item.id) || item.id === "binary-heap";
      const removal = symbol === "-" && plainRemove ? !value : symbol === "-" && item.id === "binary-search-tree" && integer(value);
      const search = symbol === "?" && !["binary-heap", "circular-queue"].includes(item.id) || symbol === "~" && item.id === "doubly-linked-list";
      const expectsValue = symbol === "+" || search;
      const validValue = word ? /^\p{L}{1,8}$/u.test(value) : integer(value);
      if (!(removal || expectsValue && validValue)) message("errorOperation", index + 1);
      const op = { "+": "add", "?": "find", "-": "remove", "~": "back" }[symbol];
      return { op, value: word ? value.toLowerCase() : Number(value) };
    });
  }
  function needsSource(item) {
    return ["bfs", "dfs", "dijkstra", "prim", "hamiltonian-cycle", "eulerian-cycle"].includes(item.id);
  }
  function fields(item) {
    const { group, id } = item;
    if (group === "sort" || group === "search") return [
      ["values", "text", group === "search" && id !== "linear-search" ? "sortedHelp" : "valuesHelp"],
      ...group === "search" ? [["target", "number", null]] : []
    ];
    if (group === "graph") return [
      ["nodes", "text", "nodesHelp"],
      ["edges", "textarea", weightedIds.has(id) ? "weightedHelp" : "edgesHelp"],
      ...needsSource(item) ? [["source", "text", null]] : [],
      ...directedIds.has(id) ? [["directed", "checkbox", null]] : []
    ];
    if (id === "convex-hull") return [["points", "textarea", "pointsHelp"]];
    if (id === "huffman") return [["text", "textarea", "textHelp"]];
    const help = {
      "binary-heap": "queueHelp",
      "circular-queue": "queueHelp",
      linked: "linkedHelp",
      "doubly-linked-list": "doublyHelp",
      "binary-search-tree": "bstHelp",
      trie: "trieHelp"
    };
    return [["operations", "textarea", id === "linked-list" ? help.linked : help[id] ?? "operationsHelp"]];
  }
  function run(item, raw) {
    const { group, id } = item;
    if (group === "sort" || group === "search") {
      const parts = tokens(raw.values);
      if (parts.length < 2 || parts.length > 14 || parts.some((part) => !integer(part))) message("errorValues");
      const values = parts.map(Number);
      if (group === "sort") return sortTrace(id, values);
      if (!integer(raw.target.trim())) message("errorTarget");
      return searchTrace(id, values, Number(raw.target));
    }
    if (group === "graph") return graphTrace(id, readGraph(item, raw));
    if (id === "convex-hull") {
      const coordinates = rows(raw.points);
      if (coordinates.length < 3 || coordinates.length > 18) message("errorPoints");
      const points = coordinates.map((line, index) => {
        const parts = tokens(line);
        if (parts.length !== 2 || parts.some((part) => !integer(part) || Number(part) > 100)) message("errorPoint", index + 1);
        return parts.map(Number);
      });
      if (new Set(points.map((point) => point.join(","))).size < 3) message("errorPoints");
      return hullTrace(points);
    }
    if (id === "huffman") {
      const chars = [...raw.text];
      if (chars.length < 1 || chars.length > 48 || new Set(chars).size > 10 || /[\p{C}\n\r\t]/u.test(raw.text)) message("errorText");
      return huffmanTrace(raw.text);
    }
    const operations = readOperations(item, raw);
    if (sequenceIds.has(id)) return linearTrace(id, operations);
    if (id === "binary-heap") return heapTrace(operations);
    if (id === "trie") return trieTrace(operations);
    if (id === "b-tree" || id === "b-plus-tree") return multiwayTrace(id, operations);
    return binaryTreeTrace(id, operations);
  }

  // src/language.mjs
  var strings = {
    home: "Inicio|Home",
    catalog: "Catálogo|Catalog",
    articles: "Artículos|Articles",
    about: "Acerca de|About",
    skip: "Saltar al contenido|Skip to content",
    nav: "Navegación principal|Main navigation",
    dark: "Activar modo oscuro|Switch to dark mode",
    light: "Activar modo claro|Switch to light mode",
    language: "Idioma|Language",
    heroTitle: "Algoritmos paso a paso|Algorithms step by step",
    heroText: "Cambia los datos, avanza una instrucción y observa cómo se ordena una lista o se recorre un grafo.|Change the data and step through a list sort or a graph traversal, one instruction at a time.",
    heroAction: "Explorar catálogo|Explore the catalog",
    preview: "Ejemplo interactivo|Interactive example",
    previewReady: "¿Cuál va primero, {0} o {1}?|Which comes first, {0} or {1}?",
    all: "Todos|All",
    find: "Buscar algoritmos|Find algorithms",
    findHelp: "Buscar por nombre o complejidad|Search by name or complexity",
    catalogText: "Busca por nombre o complejidad y filtra por familia.|Search by name or complexity and filter by family.",
    counts: "{0} visualizadores|{0} visualizers",
    noResults: "Ningún algoritmo coincide con la búsqueda.|No algorithms match your search.",
    clear: "Limpiar búsqueda|Clear search",
    levels: "Inicial,Intermedio,Avanzado|Beginner,Intermediate,Advanced",
    open: "Abrir visualizador|Open visualizer",
    family: "Familia|Family",
    subgraphs: "Árboles de expansión mínima|Minimum spanning trees",
    comparisons: "Comparativas|Comparisons",
    comparisonText: "Dos estrategias, los mismos datos de entrada.|Two approaches using the same input.",
    visualizer: "Visualizador|Visualizer",
    edit: "Editar datos|Edit data",
    input: "Datos de entrada|Input data",
    code: "Pseudocódigo|Pseudocode",
    event: "En este paso|In this step",
    complexity: "Complejidad|Complexity",
    time: "Tiempo|Time",
    space: "Espacio|Space",
    best: "Mejor caso|Best case",
    average: "Caso promedio|Average case",
    worst: "Peor caso|Worst case",
    measure: "Coste temporal|Time cost",
    complexityNote: "Los costes describen el algoritmo y sus estructuras de datos. La grabación de los pasos añade memoria para la visualización.|These costs describe the algorithm and its data structures. Recording steps adds memory for visualization.",
    play: "Reproducir|Play",
    pause: "Pausar|Pause",
    replay: "Repetir|Replay",
    step: "Siguiente paso|Next step",
    prev: "Paso anterior|Previous step",
    speed: "Velocidad|Speed",
    reset: "Reiniciar|Reset",
    shuffle: "Mezclar|Shuffle",
    shuffled: "Valores mezclados. La ejecución vuelve al inicio.|Values shuffled. The run is back at the start.",
    chart: "Estado de la visualización|Visualization state",
    steps: "Paso {0} de {1}|Step {0} of {1}",
    progress: "Progreso de la ejecución|Execution progress",
    paused: "Pausa en el paso {0}.|Paused at step {0}.",
    playing: "Reproducción en curso.|Playing the visualization.",
    ready: "Listo para empezar. Reproduce o avanza un paso.|Ready to start. Play or advance one step.",
    apply: "Aplicar datos|Apply input",
    loadExample: "Cargar ejemplo|Load example",
    applied: "Datos aplicados. La ejecución vuelve al inicio.|Input applied. The run is back at the start.",
    exampleLoaded: "Ejemplo cargado.|Example loaded.",
    values: "Valores|Values",
    target: "Objetivo|Target",
    nodes: "Vértices|Vertices",
    edges: "Aristas|Edges",
    source: "Origen|Source",
    directed: "Grafo dirigido|Directed graph",
    operations: "Operaciones|Operations",
    points: "Puntos|Points",
    text: "Texto|Text",
    valuesHelp: "De 2 a 14 enteros de 0 a 999, separados por comas.|Enter 2–14 integers from 0 to 999, separated by commas.",
    sortedHelp: "De 2 a 14 enteros de 0 a 999. El visualizador los ordena antes de la búsqueda.|Enter 2–14 integers from 0 to 999. The visualizer sorts them before searching.",
    nodesHelp: "Nombres únicos y alfanuméricos de 1 a 3 caracteres. Ejemplo: A, B, C.|Use unique alphanumeric names of 1–3 characters. Example: A, B, C.",
    edgesHelp: "Una arista por línea con origen y destino. Ejemplo: A B.|Use one edge per line, with its endpoints. Example: A B.",
    weightedHelp: "Una arista por línea con origen, destino y peso de 0 a 999. Ejemplo: A B 4.|Use one edge per line with endpoints and weight from 0 to 999. Example: A B 4.",
    pointsHelp: "De 3 a 18 puntos, uno por línea, con coordenadas de 0 a 100. Ejemplo: 20 70.|Enter 3–18 points, one per line, with coordinates from 0 to 100. Example: 20 70.",
    textHelp: "Hasta 48 caracteres y 10 símbolos distintos. Los espacios también son símbolos.|Up to 48 characters and 10 distinct symbols. Spaces count as symbols.",
    operationsHelp: "Una operación por línea. + 40 inserta y ? 40 busca una clave.|Use one operation per line. + 40 inserts and ? 40 searches for a key.",
    bstHelp: "Una operación por línea. + 40 inserta, ? 40 busca y − 40 elimina.|Use one operation per line. + 40 inserts, ? 40 searches, and − 40 deletes.",
    queueHelp: "Una operación por línea. + 40 añade un valor y − extrae el siguiente.|Use one operation per line. + 40 adds a value and − extracts the next.",
    linkedHelp: "Una operación por línea. + 40 inserta al inicio, − quita el primero y ? 40 busca.|Use one operation per line. + 40 inserts at the head, − removes the head, and ? 40 searches.",
    doublyHelp: "Usa + 40 para insertar, − para quitar el primero, ? 40 para buscar y ~ 40 para buscar desde el final.|Use + 40 to insert, − to remove the head, ? 40 to search, and ~ 40 to search from the tail.",
    trieHelp: "Usa + sol para insertar y ? sol para buscar. Cada palabra puede tener hasta 8 letras.|Use + sun to insert and ? sun to search. Each word can have up to 8 letters.",
    errorNodes: "Escribe entre 2 y {0} vértices únicos con nombres de 1 a 3 letras o números.|Enter 2–{0} unique vertices with names of 1–3 letters or digits.",
    errorSource: "Elige como origen uno de los vértices de la lista.|Enter one of the listed vertices as the source.",
    errorEdgeCount: "Reduce la lista a un máximo de 28 aristas.|Use no more than 28 edges.",
    errorEdge: "Corrige la arista {0}. Usa dos vértices distintos de la lista y añade el peso si corresponde.|Fix edge {0}. Use two distinct vertices from the list and add a weight when required.",
    errorDuplicateEdge: "Elimina la arista repetida de la línea {0}.|Remove the duplicate edge on line {0}.",
    errorOperations: "Escribe entre 1 y 18 operaciones.|Enter 1–18 operations.",
    errorOperation: "Corrige la operación {0} según el formato indicado.|Fix operation {0} using the format shown.",
    errorValues: "Escribe de 2 a 14 enteros de 0 a 999, separados por comas.|Enter 2–14 integers from 0 to 999, separated by commas.",
    errorTarget: "Escribe un objetivo entero entre 0 y 999.|Enter a whole-number target from 0 to 999.",
    errorPoints: "Escribe de 3 a 18 puntos, con al menos 3 puntos distintos.|Enter 3–18 points, with at least 3 distinct points.",
    errorPoint: "Corrige el punto {0}. Cada coordenada debe ser un entero de 0 a 100.|Fix point {0}. Each coordinate must be an integer from 0 to 100.",
    errorText: "Escribe de 1 a 48 caracteres en una línea, con hasta 10 símbolos distintos.|Enter 1–48 characters on one line, with up to 10 distinct symbols.",
    array: "Arreglo|Array",
    sortedStatus: "En su lugar|In place",
    comparingStatus: "Valor activo|Active value",
    restingStatus: "Por procesar|Pending",
    swappingStatus: "Movimiento|Move",
    comparisonsCount: "Comparaciones|Comparisons",
    movesCount: "Movimientos|Moves",
    queue: "Cola o pila|Queue or stack",
    path: "Camino|Path",
    visited: "Visitados|Visited",
    graphState: "Vértice: {0}. Conexión: {1}. {2}.|Vertex: {0}. Edge: {1}. {2}.",
    graphEdges: "Aristas del grafo|Graph edges",
    selectedEdges: "Aristas destacadas|Highlighted edges",
    distancesList: "Distancias|Distances",
    bins: "Grupos por dígito|Digit buckets",
    table: "Símbolos y valores|Symbols and values",
    slot: "Posición {0}|Position {0}",
    front: "Inicio de la cola|Front of queue",
    back: "Siguiente inserción|Next insertion",
    full: "Cola llena|Full queue",
    emptyVisual: "La estructura está vacía.|The structure is empty.",
    treeDescription: "Nodos y sus hijos|Nodes and their children",
    leafLinks: "Orden de las hojas|Leaf order",
    missing: "No encontramos esta página.|We couldn’t find this page.",
    backCatalog: "Volver al catálogo|Back to catalog",
    byline: "Una guía visual de algoritmos y estructuras de datos.|A visual guide to algorithms and data structures.",
    articlesIntro: "Guías breves para pasar del dibujo al código.|Short guides for going from the diagram to the code.",
    related: "Explorar visualizadores|Explore visualizers",
    aboutTitle: "Acerca de Traza|About Traza",
    aboutLead: "Traza es un sitio para aprender algoritmos y estructuras de datos siguiendo sus operaciones una por una.|Traza is a site for learning algorithms and data structures by following their operations one at a time.",
    aboutUse: "Cómo usar el sitio|How to use the site",
    aboutUseText: "Elige una lección en el catálogo. Ejecuta el ejemplo o edita los datos. Pausa o recorre los pasos para comparar el dibujo con el pseudocódigo y la explicación.|Choose a lesson in the catalog. Run the example or edit the input. Pause or step through it to compare the diagram with the pseudocode and explanation.",
    aboutCosts: "Cómo leer la complejidad|How to read complexity",
    aboutCostsText: "La tabla explica cómo crece el coste de la variante que se ejecuta. Las comparativas aplican dos estrategias a los mismos datos para mostrar qué decisiones toma cada una.|The table explains how the cost of the implemented variant grows. Comparisons run two approaches on the same input to show the decisions each one makes.",
    aboutAccess: "Accesibilidad e idiomas|Accessibility and languages",
    aboutAccessText: "El contenido está disponible en español e inglés. Puedes cambiar el modo de color, usar el teclado y seguir descripciones de los pasos. Traza respeta la preferencia de movimiento reducido.|Content is available in Spanish and English. You can change the color mode, use the keyboard, and follow text descriptions of the steps. Traza respects the reduced-motion preference.",
    aboutTech: "Cómo funciona Traza|How Traza works",
    aboutTechText: "Los visualizadores se ejecutan en tu navegador. Las preferencias de idioma y tema se guardan en este dispositivo.|Visualizations run in your browser. Language and theme preferences are saved on this device.",
    loadError: "No se pudo preparar la visualización. Carga el ejemplo e inténtalo de nuevo.|The visualization could not be prepared. Load the example and try again."
  };
  var events = {
    compare: "Compara {0} con {1}.|Compare {0} with {1}.",
    swap: "Intercambia {0} y {1}.|Swap {0} and {1}.",
    fixed: "{0} queda en su posición final.|{0} is in its final position.",
    early: "La pasada termina sin intercambios. El arreglo ya está ordenado.|The pass made no swaps. The array is sorted.",
    sorted: "Arreglo ordenado: {0}.|Sorted array: {0}.",
    selectMin: "Busca el menor valor desde el índice {0}.|Scan for the minimum starting at index {0}.",
    insert: "Busca dónde insertar {0} en el tramo ordenado.|Find where {0} belongs in the sorted prefix.",
    prefix: "El tramo del índice 0 al {0} está ordenado.|The prefix from index 0 through {0} is sorted.",
    pivot: "El pivote de este tramo es {0}.|The pivot for this range is {0}.",
    split: "Divide el intervalo del índice {0} al {1}.|Split the interval from index {0} through {1}.",
    merge: "Mezcla los tramos del índice {0} al {1}.|Merge the ranges from index {0} through {1}.",
    heapify: "Construye un montículo con el mayor valor en la raíz.|Build a max heap with the largest value at the root.",
    radix: "Procesa el dígito de la posición {0}.|Process the digit at place value {0}.",
    bucket: "Coloca {0} en el grupo {1}.|Put {0} in bucket {1}.",
    collect: "Recoge los grupos en orden de dígito.|Collect the buckets in digit order.",
    probe: "El índice {0} contiene {1}. El objetivo es {2}.|Index {0} contains {1}. The target is {2}.",
    found: "{0} está en el índice {1}.|Found {0} at index {1}.",
    notFound: "No se encontró {0}.|{0} was not found.",
    visit: "Visita el vértice {0}.|Visit vertex {0}.",
    discover: "Descubre {0} desde {1}.|Discover {0} from {1}.",
    order: "Orden obtenido: {0}.|Resulting order: {0}.",
    nearest: "Fija la distancia de {0} en {1}.|Fix the distance of {0} at {1}.",
    relax: "Mejora la distancia a {0}: ahora es {1}.|Improve the distance to {0}: it is now {1}.",
    distances: "Se han fijado las distancias alcanzables. Los vértices inalcanzables tienen distancia ∞.|Reachable distances are final. Unreachable vertices have distance ∞.",
    indegree: "Vértices iniciales sin entradas: {0}.|Initial vertices with no incoming edges: {0}.",
    topoTake: "Añade {0} al orden. Ya no tiene dependencias pendientes.|Add {0} to the order. It has no pending dependencies.",
    topoDegree: "El grado de entrada de {0} baja a {1}.|The indegree of {0} drops to {1}.",
    cycleDetected: "Hay un ciclo dirigido. No existe un orden topológico completo.|A directed cycle prevents a complete topological order.",
    tryNode: "Prueba {0} como siguiente vértice del camino.|Try {0} as the next vertex on the path.",
    backtrack: "Quita {0} del camino y prueba otra rama.|Remove {0} from the path and try another branch.",
    cycle: "Ciclo encontrado: {0}.|Cycle found: {0}.",
    noCycle: "No se encontró un ciclo que visite cada vértice una vez.|No cycle visits every vertex exactly once.",
    oddDegree: "No hay ciclo euleriano: {0} tiene grado impar.|No Eulerian cycle: odd degree at {0}.",
    follow: "Recorre la arista de {0} a {1}.|Traverse the edge from {0} to {1}.",
    cycleAdd: "Añade {0} al circuito inverso.|Append {0} to the reversed circuit.",
    disconnectedEdges: "Las aristas no pertenecen a un solo componente conectado.|The edges do not lie in one connected component.",
    takeEdge: "Añade la arista {0}–{1}, de peso {2}.|Add edge {0}–{1} of weight {2}.",
    component: "Inicia otro árbol en {0}.|Start a tree at {0}.",
    consider: "Considera la arista {0}–{1}.|Consider edge {0}–{1}.",
    skipEdge: "La arista {0}–{1} cerraría un ciclo. Se descarta.|Edge {0}–{1} would close a cycle. Skip it.",
    components: "Selecciona aristas salientes para {0} componentes.|Choose outgoing edges for {0} components.",
    mst: "Bosque de peso total {0} con {1} componentes.|Forest with total weight {0} and {1} components.",
    queueFull: "La cola ya ocupa sus {0} posiciones.|All {0} slots in the queue are occupied.",
    enqueue: "Encola {0} en la posición {1}.|Enqueue {0} at slot {1}.",
    dequeue: "Extrae {0}. El inicio avanza a la posición {1}.|Dequeue {0}. The head advances to slot {1}.",
    prepend: "Inserta {0} como primer nodo.|Insert {0} as the head.",
    removeHead: "Quita {0} y actualiza el primer nodo.|Remove {0} and update the head.",
    empty: "La estructura está vacía. No hay valores que quitar.|The structure is empty. There are no values to remove.",
    inspect: "Examina la clave {0}.|Inspect key {0}.",
    size: "Operaciones completadas. La estructura contiene {0} elementos.|Operations complete. The structure contains {0} items.",
    heapAdd: "Añade {0} al final del montículo.|Append {0} to the heap.",
    heapUp: "Sube {0} para restaurar el orden del montículo.|Move {0} up to restore the heap order.",
    heapReplace: "Mueve {0} a la raíz para rellenar el hueco.|Move {0} to the root to fill the gap.",
    heapDown: "Restaura el orden del montículo hacia abajo. Ahora visita {0}.|Sift down to restore heap order. Now visit {0}.",
    heapRemove: "Extrae el mínimo: {0}.|Extract the minimum: {0}.",
    trieFollow: "Sigue el enlace de la letra «{0}».|Follow the link for letter “{0}”.",
    trieCreate: "Crea un enlace para la letra «{0}».|Create a link for letter “{0}”.",
    trieStore: "Marca el final de «{0}».|Mark the end of “{0}”.",
    trieFound: "Se encontró {0}.|Found {0}.",
    treeAdd: "Inserta {0} en el árbol.|Insert {0} into the tree.",
    treeRemove: "Elimina {0} y vuelve a enlazar los nodos afectados.|Delete {0} and reconnect affected nodes.",
    rotateLeft: "Aplica una rotación a la izquierda en el nodo {0}.|Apply a left rotation at node {0}.",
    rotateRight: "Aplica una rotación a la derecha en el nodo {0}.|Apply a right rotation at node {0}.",
    flipColors: "Cambia los colores de los enlaces en torno a {0}.|Flip link colors around {0}.",
    splay: "Las rotaciones dejan {0} en la raíz.|Rotations bring {0} to the root.",
    duplicate: "La clave {0} ya existe. El árbol no cambia.|Key {0} is already present. The tree remains as it was.",
    inspectPage: "Examina el nodo con claves {0}.|Inspect the node with keys {0}.",
    splitPage: "Divide el nodo y usa {0} como separador.|Split the node and use {0} as the separator.",
    hullPop: "Retira ({0}): el giro no mantiene el borde convexo.|Remove ({0}): the turn does not keep the boundary convex.",
    hullAdd: "Añade ({0}) al borde en construcción.|Add ({0}) to the current boundary.",
    hullDone: "La envolvente tiene {0} vértices.|The hull has {0} vertices.",
    frequencies: "Cuenta {0} símbolos distintos.|Count {0} distinct symbols.",
    combine: "Une los pesos {0} y {1} en un nodo de peso {2}.|Merge weights {0} and {1} into a node of weight {2}.",
    huffmanDone: "Los códigos de prefijo representan el mensaje en {0} bits.|The prefix codes represent the message in {0} bits."
  };
  function translator(language) {
    const index = language === "en" ? 1 : 0;
    return (key, ...args) => (strings[key] ?? events[key] ?? key).split("|")[index]?.replace(/\{(\d+)\}/g, (_, position2) => args[position2] ?? "") ?? key;
  }

  // src/plots.mjs
  function escapeText(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }
  var label = escapeText;
  var infinity = (value) => value === Infinity ? "∞" : value;
  function notes(frame, t2) {
    const { data, kind } = frame;
    const notes2 = [];
    if (kind === "bars") {
      notes2.push([t2("array"), data.items.map((item) => item.value).join(", ")]);
      if (data.target !== void 0) notes2.push([t2("target"), data.target]);
      if (data.buckets) notes2.push([t2("bins"), data.buckets.map((bucket, index) => bucket.length ? index + ": " + bucket.join(", ") : "").filter(Boolean).join(" · ")]);
    }
    if (kind === "graph") {
      if (data.visited?.length) notes2.push([t2("visited"), data.visited.join(", ")]);
      if (data.frontier?.length) notes2.push([t2("queue"), data.frontier.join(" → ")]);
      if (data.path?.length) notes2.push([t2("path"), data.path.join(" → ")]);
      if (data.distances) notes2.push([t2("distancesList"), Object.entries(data.distances).map(([node, distance]) => node + " " + infinity(distance)).join(" · ")]);
      const describe = ({ a, b, weight }) => a + (data.graph.directed ? " → " : " – ") + b + (data.graph.weighted ? " (" + weight + ")" : "");
      notes2.push([t2("graphEdges"), data.graph.edges.map(describe).join(", ") || "∅"]);
      if (data.selected?.length) notes2.push([t2("selectedEdges"), data.selected.map((index) => describe(data.graph.edges[index])).join(", ")]);
    }
    if (kind === "tree") {
      if (data.table) notes2.push([t2("table"), data.table.map(([key, value]) => (key === " " ? "␣" : key) + " " + value).join(" · ")]);
      if (data.list?.length) notes2.push([t2("array"), data.list.join(", ")]);
    }
    if (kind === "points") {
      notes2.push([t2("points"), data.points.map((point) => "(" + point.join(", ") + ")").join(" ")]);
      if (data.path?.length) notes2.push([t2("path"), data.path.map((point) => "(" + point.join(", ") + ")").join(" → ")]);
    }
    if (kind === "sequence") {
      const count = data.circular ? data.size : data.slots.length;
      const order = Array.from({ length: count }, (_, index) => data.slots[data.circular ? (index + data.head) % data.slots.length : index]);
      notes2.push([data.circular ? t2("queue") : t2("values"), order.join(", ") || "∅"]);
    }
    return notes2.length ? '<dl class="plot-notes">' + notes2.map(([term, value]) => "<div><dt>" + label(term) + "</dt><dd>" + label(value) + "</dd></div>").join("") + "</dl>" : "";
  }
  function barPlot(container, data, t2) {
    const { items, active = [], fixed = [], range } = data;
    if (container.dataset.kind !== "bars" || container.querySelectorAll(".bar-column").length !== items.length) {
      container.innerHTML = '<div class="plot-surface bar-plot" aria-hidden="true"><div class="scale"></div><div class="bar-grid"></div><div class="bar-columns">' + items.map(() => '<div class="bar-column"><div class="bar-fill"><span></span></div></div>').join("") + '</div><div class="bar-indices">' + items.map((_, index) => "<span>" + index + "</span>").join("") + '</div></div><div class="plot-detail"></div>';
    }
    const barGroup = container.querySelector(".bar-columns");
    const columns = barGroup.children;
    const high = Math.max(10, Math.ceil(Math.max(...items.map((item) => item.value)) / 10) * 10);
    const scale = [high, Math.round(high * 0.75), Math.round(high * 0.5), Math.round(high * 0.25), 0].join(",");
    if (container.querySelector(".scale").dataset.values !== scale) {
      const scaleElement = container.querySelector(".scale");
      scaleElement.dataset.values = scale;
      scaleElement.innerHTML = scale.split(",").map((value) => "<span>" + value + "</span>").join("");
    }
    barGroup.style.setProperty("--length", items.length);
    container.querySelector(".bar-indices").style.setProperty("--length", items.length);
    for (const [index, { key, value }] of items.entries()) {
      const column = columns[key];
      column.style.setProperty("--slot", index);
      column.style.setProperty("--ratio", Math.max(1, value * 100 / high) + "%");
      column.dataset.state = fixed.includes(key) ? "fixed" : active.includes(key) ? data.tone : "rest";
      column.classList.toggle("out", !!range && (index < range[0] || index > range[1]) && !active.includes(key));
      column.querySelector("span").textContent = value;
    }
    container.querySelector(".plot-detail").innerHTML = notes({ kind: "bars", data }, t2);
  }
  function graphPlot(data, id) {
    const { graph, current, edge: activeEdge, visited = [], selected = [], distances } = data;
    const { nodes, edges, directed, weighted: weighted2 } = graph;
    const coords = Object.fromEntries(nodes.map((node, index) => {
      const angle = index * 2 * Math.PI / nodes.length - Math.PI / 2;
      return [node, [300 + 190 * Math.cos(angle), 145 + 101 * Math.sin(angle)]];
    }));
    const marker = '<defs><marker id="' + id + '-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="context-stroke"/></marker></defs>';
    const links = edges.map(({ a, b, weight }, index) => {
      const [x, y] = coords[a];
      const [tx, ty] = coords[b];
      const ox = tx - x;
      const oy = ty - y;
      const distance = Math.hypot(ox, oy);
      const nx = ox / distance;
      const ny = oy / distance;
      const double = directed && edges.some((edge) => edge.a === b && edge.b === a);
      const bow = double ? 17 : 0;
      const cx = (x + tx) / 2 - ny * bow;
      const cy = (y + ty) / 2 + nx * bow;
      const shorten = directed ? 26 : 20;
      const state = index === activeEdge ? " is-active" : selected.includes(index) ? " is-fixed" : "";
      const line = '<path class="diagram-edge' + state + '" d="M' + (x + nx * 20) + "," + (y + ny * 20) + " Q" + cx + "," + cy + " " + (tx - nx * shorten) + "," + (ty - ny * shorten) + '"' + (directed ? ' marker-end="url(#' + id + '-arrow)"' : "") + "/>";
      return line + (weighted2 ? '<text class="edge-label" x="' + cx + '" y="' + (cy - 5) + '">' + weight + "</text>" : "");
    }).join("");
    const vertices = nodes.map((node) => {
      const [x, y] = coords[node];
      const state = node === current ? " is-active" : visited.includes(node) ? " is-fixed" : "";
      return '<g class="diagram-node' + state + '" transform="translate(' + x + " " + y + ')"><circle r="20"/><text dy="5">' + label(node) + "</text></g>" + (distances ? '<text class="distance-label" x="' + x + '" y="' + (y + 35) + '">' + label(infinity(distances[node])) + "</text>" : "");
    }).join("");
    return '<div class="plot-surface graph-plot"><svg viewBox="40 0 520 300" aria-hidden="true">' + marker + links + vertices + "</svg></div>";
  }
  function sequencePlot(data, t2) {
    if (!data.slots.length) return empty(t2);
    return '<div class="plot-surface sequence-plot"><div class="sequence-slots">' + data.slots.map((value, index) => {
      const write = (data.head + data.size) % data.slots.length;
      const status = data.circular ? [index === data.head && data.size > 0 ? t2("front") : "", index === write && data.size < data.slots.length ? t2("back") : ""].filter(Boolean).join(" · ") : "";
      const edge = index < data.slots.length - 1 && !data.circular ? '<span class="sequence-link" aria-hidden="true">' + (data.doubly ? "⇄" : "→") + "</span>" : "";
      return '<div class="sequence-slot"><span class="sequence-index">' + label(t2("slot", index)) + '</span><span class="sequence-node' + (index === data.match ? " is-active" : "") + '">' + label(value ?? "—") + '</span><span class="sequence-status">' + label(status) + "</span></div>" + edge;
    }).join("") + "</div>" + (data.circular && data.size === data.slots.length ? "<p>" + label(t2("full")) + "</p>" : "") + "</div>";
  }
  function empty(t2) {
    return '<div class="plot-surface empty-plot"><p>' + label(t2("emptyVisual")) + "</p></div>";
  }
  function treePlot(data, t2) {
    if (!data.roots.length) return empty(t2);
    let cursor = 0;
    let maxDepth = 0;
    const positions = [];
    const edges = [];
    const leaves = [];
    function place(node, depth) {
      if (!node) return { x: cursor++ };
      maxDepth = Math.max(maxDepth, depth);
      const branches = node.children.length ? node.children.map((child) => place(child, depth + 1)) : [];
      const x2 = branches.length ? (branches[0].x + branches.at(-1).x) / 2 : cursor++;
      const positioned = { ...node, x: x2, depth };
      if (!node.children.length) leaves.push(positioned);
      branches.forEach((child, index) => {
        if (child.depth !== void 0) edges.push([positioned, child, index]);
      });
      positions.push(positioned);
      return positioned;
    }
    for (const node of data.roots) place(node, 0);
    const wide = positions.some((node) => node.keys.length > 1);
    const spacing = wide ? 104 : 58;
    const width = Math.max(320, cursor * spacing + 40);
    const height2 = Math.max(190, maxDepth * 62 + 102);
    const pad = (width - (cursor - 1) * spacing) / 2;
    const x = (node) => pad + node.x * spacing;
    const y = (node) => 37 + node.depth * 62;
    const paths = edges.map(([from, to, index]) => '<line class="diagram-edge" x1="' + x(from) + '" x2="' + x(to) + '" y1="' + (y(from) + 17) + '" y2="' + (y(to) - 16) + '"/>' + (from.bits ? '<text class="edge-label" x="' + (x(from) + x(to)) / 2 + '" y="' + ((y(from) + y(to)) / 2 + 2) + '">' + index + "</text>" : ""));
    if (data.linkedLeaves) {
      for (const [index, leaf] of leaves.entries()) {
        const next = leaves[index + 1];
        if (next) paths.push('<path class="diagram-edge leaf-edge" d="M' + x(leaf) + "," + (y(leaf) + 16) + " q0,18 12,18 H" + (x(next) - 12) + ' q12,0 12,-18"/>');
      }
    }
    const shapes = positions.map((node) => {
      const isActive = data.activeIds?.includes(node.id) || node.keys.some((key) => data.active?.includes(key));
      const state = isActive ? " is-active" : node.color ? " is-red" : node.fixed ? " is-fixed" : "";
      const keys = node.keys.join(" · ");
      const size = Math.max(34, keys.length * 7 + 14);
      return '<g class="diagram-node' + state + '" transform="translate(' + x(node) + " " + y(node) + ')"><rect x="' + -size / 2 + '" y="-16" width="' + size + '" height="32" rx="10"/><text dy="5">' + label(keys) + "</text>" + (node.note != null || node.balance != null || node.color ? '<text class="node-note" dy="-22">' + label(node.note ?? node.balance ?? "R") + "</text>" : "") + "</g>";
    }).join("");
    const descriptions = edges.map(([from, to]) => from.keys.join(", ") + " → " + to.keys.join(", "));
    const topology = descriptions.length ? descriptions.join(" · ") : data.roots.map((node) => node.keys.join(", ")).join(" · ");
    return '<div class="plot-surface tree-plot" tabindex="0" role="group" aria-label="' + label(t2("chart")) + '"><svg width="' + width + '" height="' + height2 + '" viewBox="0 0 ' + width + " " + height2 + '" aria-hidden="true">' + paths.join("") + shapes + '</svg></div><p class="sr-only">' + label(t2("treeDescription") + ": " + topology) + "</p>" + (data.linkedLeaves ? '<dl class="plot-notes"><div><dt>' + label(t2("leafLinks")) + "</dt><dd>" + label(leaves.map((node) => node.keys.join(", ")).join(" → ")) + "</dd></div></dl>" : "");
  }
  function pointPlot(data) {
    const coords = ([x, y]) => [40 + x * 4.4, 250 - y * 2.2];
    const points = data.path.map((point) => coords(point).join(",")).join(" ");
    const outline = data.closed ? "polygon" : "polyline";
    const dots = data.points.map((point, index) => {
      const [x, y] = coords(point);
      const state = data.active === point ? " is-active" : data.closed && data.path.includes(point) ? " is-fixed" : "";
      return '<g class="point-mark' + state + '"><circle cx="' + x + '" cy="' + y + '" r="6"/><text x="' + (x + 8) + '" y="' + (y - 5) + '">' + (index + 1) + "</text></g>";
    }).join("");
    return '<div class="plot-surface points-plot"><svg viewBox="0 0 520 280" aria-hidden="true"><path class="diagram-edge grid-axis" d="M40 29V250H480"/><text class="edge-label" x="40" y="267">0</text><text class="edge-label" x="480" y="267">100</text><text class="edge-label" x="23" y="34">100</text><' + outline + ' class="hull-line' + (data.closed ? " is-fixed" : "") + '" points="' + points + '"/>' + dots + "</svg></div>";
  }
  function paintPlot(container, frame, t2) {
    const { kind, data, tone } = frame;
    if (kind === "bars") {
      barPlot(container, { ...data, tone }, t2);
    } else {
      const focused = container.contains(document.activeElement);
      const plots = { graph: graphPlot, sequence: sequencePlot, tree: treePlot, points: pointPlot };
      container.innerHTML = plots[kind](data, kind === "graph" ? container.id : t2) + notes(frame, t2);
      if (focused) container.querySelector("[tabindex]")?.focus({ preventScroll: true });
    }
    container.dataset.kind = kind;
  }

  // app.js
  var main = document.querySelector("#main");
  var header = document.querySelector("#header");
  var footer = document.querySelector("#footer");
  var skip = document.querySelector("#skip");
  var announcer = document.querySelector("#announcer");
  var systemTheme = matchMedia("(prefers-color-scheme: dark)");
  var icons = {
    brand: "M4 19l2-5m4 5 4-10m2 10 6-15",
    arrow: "M4 12h15m-6-6 6 6-6 6",
    back: "M20 12H5m6 6-6-6 6-6",
    search: "m21 21-4.8-4.8M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z",
    play: "m8 5 12 7-12 7Z",
    pause: "M9 5v14m6-14v14",
    step: "m5 6 10 6-10 6ZM19 6v12",
    prev: "m19 6-10 6 10 6ZM5 6v12",
    reset: "M4 11a8 8 0 1 1 1.5 5.5M4 5v6h6",
    chevron: "m6 9 6 6 6-6",
    edit: "m4 16-1 5 5-1L20 8l-4-4ZM14 6l4 4",
    shuffle: "M3 6h3c4 0 7 12 12 12h3m-4-4 4 4-4 4M3 18h3c1.7 0 3.2-2 4.8-4.5M13 9.5C14.5 7.5 16 6 18 6h3m-4-4 4 4-4 4",
    moon: "M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z",
    sun: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5m-3 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + icons[name] + '"/></svg>';
  }
  function stored(key) {
    try {
      return localStorage.getItem("traza-" + key);
    } catch {
      return null;
    }
  }
  function remember(key, value) {
    try {
      localStorage.setItem("traza-" + key, value);
    } catch {
    }
  }
  var lang = stored("language") === "en" ? "en" : "es";
  var theme = stored("theme");
  var t = translator(lang);
  var languageIndex = lang === "en" ? 1 : 0;
  var currentRoute;
  var session;
  var playing = false;
  var timer;
  var position = 0;
  var speed = 1;
  var previewPosition = 0;
  var previewRun = run(byId["bubble-sort"], example(byId["bubble-sort"]));
  var filter = { group: "all", search: "", mst: false };
  var pick = (array) => array[languageIndex];
  var lessonLink = (item) => "#/learn/" + item.id;
  var heading = (type, title) => "<" + type + ">" + escapeText(title) + "</" + type + ">";
  function brand() {
    return '<a class="brand" href="#/" aria-label="Traza"><span class="brand-mark">' + icon("brand") + '</span><span translate="no">Traza<span class="brand-dot">.</span></span></a>';
  }
  function setTheme() {
    const active = theme === "light" || theme === "dark" ? theme : systemTheme.matches ? "dark" : "light";
    document.documentElement.dataset.theme = active;
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue("--page").trim();
    const control = document.querySelector("#theme");
    if (control) {
      const title = t(active === "dark" ? "light" : "dark");
      control.innerHTML = icon(active === "dark" ? "sun" : "moon");
      control.setAttribute("aria-label", title);
      control.title = title;
    }
  }
  function layout() {
    const tab = currentRoute.type === "learn" ? "catalog" : currentRoute.type === "compare" ? "comparisons" : currentRoute.type === "article" ? "articles" : currentRoute.type;
    const nav = ["home", "catalog", "comparisons", "articles", "about"].map((id) => '<a href="#/' + (id === "home" ? "" : id) + '"' + (id === tab ? ' aria-current="page"' : "") + ">" + escapeText(t(id)) + "</a>").join("");
    header.innerHTML = '<div class="site-width header-content">' + brand() + '<nav class="site-nav" aria-label="' + escapeText(t("nav")) + '">' + nav + '</nav><div class="preferences"><label class="sr-only" for="lang">' + escapeText(t("language")) + '</label><select id="lang" class="language-picker"><option lang="es" value="es">ES</option><option lang="en" value="en">EN</option></select><button id="theme" class="icon-button" type="button"></button></div></div>';
    skip.textContent = t("skip");
    footer.innerHTML = '<div class="site-width footer-content">' + brand() + "<p>" + escapeText(t("byline")) + '</p><a href="#/about">' + escapeText(t("about")) + "</a></div>";
    const changeLanguage = document.querySelector("#lang");
    changeLanguage.value = lang;
    changeLanguage.addEventListener("change", () => {
      if (session && ["learn", "compare"].includes(currentRoute.type)) session.draft = readForm();
      lang = changeLanguage.value;
      remember("language", lang);
      render(false);
      document.querySelector("#lang").focus();
    });
    document.querySelector("#theme").addEventListener("click", () => {
      theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      remember("theme", theme);
      setTheme();
    });
    setTheme();
  }
  function route() {
    const hash = location.hash.replace(/^#\/?/, "");
    const [name, id] = hash.split("/");
    const type = name || "home";
    if (type === "learn" && byId[id]) return { type, item: byId[id], key: hash };
    if (type === "compare") {
      const comparison = comparisons.find((entry2) => entry2.id === id);
      if (comparison) return { type, comparison, key: hash };
    }
    if (type === "article") {
      const article2 = articles.find((entry2) => entry2.id === id);
      if (article2) return { type, article: article2, key: hash };
    }
    if (["home", "catalog", "comparisons", "articles", "about"].includes(type) && id === void 0) return { type, key: hash };
    return { type: "missing", key: hash };
  }
  function groupTitle(id) {
    const group = groups.find(([key]) => key === id);
    return group[languageIndex + 1];
  }
  function levelTitle(level) {
    return t("levels").split(",")[level];
  }
  function badge(item) {
    return item.time.length > 1 ? item.time[1].replace("*", "") : item.time[0];
  }
  var symbols = {
    sort: "M3 20V11m6 9V4m6 16V8m6 12V2",
    search: icons.search,
    graph: "M4 6l16 2-9 12zM2 4h4v4H2zM18 6h4v4h-4zM9 18h4v4H9z",
    structures: "M2 6h20v12H2zM9 6v12m6-12v12",
    trees: "M10 3h4v4h-4zM3 17h4v4H3zM17 17h4v4h-4zM12 7v5M5 17v-5h14v5",
    other: "M3 10l6-7 11 3 1 10-8 5-9-3z"
  };
  function catalogRows(items) {
    return groups.map(([group]) => {
      const rows2 = items.filter((item) => item.group === group);
      if (!rows2.length) return "";
      const symbol = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="' + symbols[group] + '"/></svg>';
      return '<section class="family"><h3>' + symbol + escapeText(groupTitle(group)) + "</h3>" + rows2.map((item) => '<a class="catalog-card" href="' + lessonLink(item) + '"><strong>' + escapeText(pick(item.title)) + '</strong><span class="formula">' + escapeText(badge(item)) + '</span><span class="description">' + escapeText(pick(item.description)) + '</span><span class="level">' + escapeText(levelTitle(item.level)) + "</span>" + icon("arrow") + "</a>").join("") + "</section>";
    }).join("");
  }
  function comparisonSection() {
    return '<section class="comparison-section" aria-labelledby="compare-heading"><h2 id="compare-heading">' + escapeText(t("comparisons")) + '</h2><p class="section-note">' + escapeText(t("comparisonText")) + '</p><div class="comparison-grid">' + comparisons.map((entry2) => '<a class="comparison-card" href="#/compare/' + entry2.id + '"><div><h3>' + escapeText(pick(entry2.title)) + "</h3><p>" + escapeText(pick(entry2.description)) + "</p></div>" + icon("arrow") + "</a>").join("") + "</div></section>";
  }
  function catalogSection() {
    const pills = [["all", t("all")], ...groups.map(([name]) => [name, groupTitle(name)])].map(([id, title]) => '<button class="filter-button" type="button" data-filter="' + id + '" aria-pressed="' + (filter.group === id) + '">' + escapeText(title) + "</button>").join("");
    return '<section class="catalog-section" aria-labelledby="catalog-heading"><div class="section-heading"><div><h2 id="catalog-heading">' + escapeText(t("catalog")) + '</h2><p class="section-note">' + escapeText(t("catalogText")) + '</p></div><label class="search-box">' + icon("search") + '<span class="sr-only">' + escapeText(t("find")) + '</span><input type="search" name="search" id="catalog-search" autocomplete="off" value="' + escapeText(filter.search) + '" placeholder="' + escapeText(t("findHelp")) + '"></label></div><div class="filters" role="group" aria-label="' + escapeText(t("family")) + '">' + pills + '</div><label class="mst-filter" id="mst-filter"><input type="checkbox" id="mst-only"' + (filter.mst ? " checked" : "") + "> " + escapeText(t("subgraphs")) + '</label><p class="catalog-count" id="catalog-count" role="status"></p><div class="catalog-grid" id="catalog-grid"></div></section>';
  }
  function matchable(value) {
    return value.normalize("NFD").replace(/\p{Mark}/gu, "").toLowerCase();
  }
  var aliases = {
    "bubble-sort": "ordenamiento de burbuja",
    "quick-sort": "ordenamiento rápido",
    "merge-sort": "ordenamiento por mezcla fusión",
    "heap-sort": "ordenamiento por montículo",
    bfs: "búsqueda en amplitud búsqueda en anchura",
    dfs: "búsqueda en profundidad"
  };
  function updateCatalog() {
    const query = matchable(filter.search.trim());
    const visible = catalog.filter((item) => (filter.group === "all" || item.group === filter.group) && !(filter.group === "graph" && filter.mst && !mstIds.has(item.id)) && (!query || matchable([aliases[item.id], ...item.title, ...item.time, item.space, groupTitle(item.group), levelTitle(item.level)].join(" ")).includes(query)));
    document.querySelector("#catalog-count").textContent = t("counts", visible.length);
    document.querySelector("#catalog-grid").innerHTML = visible.length ? catalogRows(visible) : '<div class="empty-results"><p>' + escapeText(t("noResults")) + '</p><button class="button secondary" type="button" id="clear">' + escapeText(t("clear")) + "</button></div>";
    document.querySelector("#clear")?.addEventListener("click", () => {
      filter.search = "";
      const input = document.querySelector("#catalog-search");
      input.value = "";
      updateCatalog();
      input.focus();
    });
    document.querySelector("#mst-filter").hidden = filter.group !== "graph";
  }
  function bindCatalog() {
    document.querySelector("#catalog-search").addEventListener("input", (event) => {
      filter.search = event.target.value;
      updateCatalog();
    });
    document.querySelector("#mst-only").addEventListener("change", (event) => {
      filter.mst = event.target.checked;
      updateCatalog();
    });
    for (const button of document.querySelectorAll("[data-filter]")) {
      button.addEventListener("click", () => {
        filter.group = button.dataset.filter;
        for (const choice of document.querySelectorAll("[data-filter]")) {
          choice.setAttribute("aria-pressed", String(choice === button));
        }
        updateCatalog();
      });
    }
    updateCatalog();
  }
  function renderHome(isCatalog) {
    const hero = isCatalog ? '<div class="page-heading"><h1>' + escapeText(t("catalog")) + "</h1></div>" : '<section class="home-hero" aria-labelledby="hero-title"><div class="hero-copy"><h1 id="hero-title">' + (lang === "es" ? "Algoritmos <em>paso a paso.</em>" : "Algorithms <em>step by step.</em>") + "</h1><p>" + escapeText(t("heroText")) + '</p><a class="button primary hero-cta" href="#/catalog">' + escapeText(t("heroAction")) + icon("arrow") + '</a></div><div class="hero-demo"><div class="demo-header"><h2><a href="#/learn/bubble-sort">Bubble Sort' + icon("arrow") + '</a></h2><span class="preview-step" id="preview-step"></span></div><div class="preview-plot" id="preview-plot"></div><div class="demo-controls"><p class="preview-event" id="preview-event"></p><div class="demo-keys"><button id="preview-prev" class="button" aria-label="' + escapeText(t("prev")) + '">' + icon("prev") + '</button><button id="preview-advance" class="button">' + escapeText(t("step")) + icon("step") + "</button></div></div></div></section>";
    main.innerHTML = '<div class="site-width site-content">' + hero + catalogSection() + comparisonSection() + "</div>";
    bindCatalog();
    if (!isCatalog) {
      let update2 = function() {
        const frame = previewRun.frames[previewPosition];
        const plot = document.querySelector("#preview-plot");
        paintPlot(plot, frame, t);
        plot.classList.toggle("ready", !previewPosition);
        if (!previewPosition) {
          for (const bar of [...plot.querySelectorAll(".bar-column")].slice(0, 2)) bar.dataset.state = "compare";
        }
        document.querySelector("#preview-prev").disabled = !previewPosition;
        document.querySelector("#preview-advance").innerHTML = previewPosition === previewRun.frames.length - 1 ? escapeText(t("reset")) + icon("reset") : escapeText(t("step")) + icon("step");
        const message2 = previewPosition ? t(...frame.event) : t("previewReady", frame.data.items[0].value, frame.data.items[1].value);
        const feedback = document.querySelector("#preview-event");
        feedback.textContent = previewPosition === 1 ? lang === "es" ? "64 > 32. Hay que intercambiarlos." : "64 > 32. Swap the pair." : message2;
        if (previewPosition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          feedback.animate([{ transform: "translateY(4px)", opacity: 0.5 }, { transform: "none", opacity: 1 }], { duration: 180, easing: "ease-out" });
        }
        document.querySelector("#preview-step").textContent = t("steps", previewPosition, previewRun.frames.length - 1);
        return feedback.textContent;
      };
      document.querySelector("#preview-prev").addEventListener("click", () => {
        previewPosition = Math.max(0, previewPosition - 1);
        announce(update2());
      });
      document.querySelector("#preview-advance").addEventListener("click", () => {
        previewPosition = (previewPosition + 1) % previewRun.frames.length;
        announce(update2());
      });
      update2();
    }
  }
  function inputField([key, type, help], raw) {
    const described = help ? ' aria-describedby="' + key + '-help"' : "";
    const code = key === "operations" || key === "edges" || key === "points";
    const textarea = '<textarea id="field-' + key + '" name="' + key + '"' + described + ' rows="' + (key === "text" ? 2 : 5) + '" autocomplete="off" spellcheck="false"' + (code ? ' class="code-field"' : "") + ">" + escapeText(raw[key]) + "</textarea>";
    const input = '<input id="field-' + key + '" name="' + key + '" type="text"' + (type === "number" ? ' inputmode="numeric"' : "") + ' autocomplete="off" spellcheck="false"' + described + ' value="' + escapeText(raw[key]) + '">';
    if (type === "checkbox") {
      return '<label class="check-field"><input type="checkbox" name="' + key + '"' + (raw[key] ? " checked" : "") + "> " + escapeText(t(key)) + "</label>";
    }
    return '<div class="input-field"><label for="field-' + key + '">' + escapeText(t(key)) + "</label>" + (type === "textarea" ? textarea : input) + (help ? '<p id="' + key + '-help">' + escapeText(t(help)) + "</p>" : "") + "</div>";
  }
  function editor() {
    const allFields = fields(session.items[0]).map((field) => inputField(field, session.draft ?? session.raw)).join("");
    return '<details class="editor panel" id="editor"' + (session.editorOpen ? " open" : "") + "><summary>" + icon("edit") + "<span>" + escapeText(t("edit")) + "</span>" + icon("chevron") + '</summary><form id="input-form" novalidate><div class="form-fields">' + allFields + '</div><p class="form-error" id="form-error" role="status"></p><div class="form-actions"><button type="submit" class="button primary">' + escapeText(t("apply")) + '</button><button type="button" id="example" class="button secondary">' + escapeText(t("loadExample")) + "</button></div></form></details>";
  }
  function complexity(item) {
    const time = item.time.length === 3 ? ["best", "average", "worst"].map((name, i) => [t(name), item.time[i]]) : [[t("measure"), item.time[0]]];
    return '<section class="complexity-panel panel"><h2>' + escapeText(t("complexity")) + "</h2><dl>" + [...time, [t("space"), item.space]].map(([name, value]) => "<div><dt>" + escapeText(name) + '</dt><dd class="formula">' + escapeText(value) + "</dd></div>").join("") + "</dl><p>" + escapeText(t("complexityNote")) + "</p></section>";
  }
  function transport() {
    function control(id, name, text, cls = "secondary") {
      return '<button type="button" id="' + id + '" class="button ' + cls + '"' + (text ? "" : ' aria-label="' + escapeText(t(id)) + '" title="' + escapeText(t(id)) + '"') + ">" + icon(name) + (text ? "<span>" + escapeText(t(id)) + "</span>" : "") + "</button>";
    }
    return '<section class="transport" aria-label="' + escapeText(t("progress")) + '"><div class="timeline"><input type="range" min="0" id="progress" value="0" max="1" aria-label="' + escapeText(t("progress")) + '"><span id="step-count"></span></div><div class="playback">' + control("play", "play", true, "primary") + control("prev", "prev", false) + control("step", "step", true) + control("reset", "reset", false) + '<label for="speed" class="speed-control"><span>' + escapeText(t("speed")) + '</span><select id="speed" name="speed">' + [0.5, 1, 1.5, 2, 4].map((rate) => '<option value="' + rate + '"' + (speed === rate ? " selected" : "") + ">" + new Intl.NumberFormat(lang).format(rate) + "×</option>").join("") + "</select></label></div></section>";
  }
  function tracePanel(item, index) {
    return '<section class="trace-panel panel"><h2>' + escapeText(t("event")) + '</h2><p class="step-event" id="event-' + index + '"></p><div id="metrics-' + index + '" class="metric-row"></div><h3>' + escapeText(t("code")) + '</h3><ol class="code-list" id="code-' + index + '">' + pick(item.code).map((line) => '<li><code translate="no">' + escapeText(line) + "</code></li>").join("") + "</ol></section>";
  }
  function beginLesson() {
    const items = currentRoute.comparison ? currentRoute.comparison.items.map((id) => byId[id]) : [currentRoute.item];
    const raw = example(items[0]);
    session = { key: currentRoute.key, items, raw, results: items.map((item) => run(item, raw)), editorOpen: false };
    position = 0;
    stop();
  }
  function renderLesson() {
    if (session?.key !== currentRoute.key) beginLesson();
    const { items } = session;
    const isComparison = items.length > 1;
    const descriptor = currentRoute.comparison ?? items[0];
    const group = isComparison ? t("comparisons") : groupTitle(items[0].group);
    const extended = isComparison ? " lesson-comparison" : "";
    const plot = (item, index) => '<section class="plot-block"><div class="plot-heading"><h2>' + escapeText(isComparison ? pick(item.title) : t("visualizer")) + "</h2>" + (item.group === "sort" && !isComparison ? '<button class="button secondary" id="shuffle" type="button">' + icon("shuffle") + escapeText(t("shuffle")) + "</button>" : '<span class="formula">' + escapeText(badge(item)) + "</span>") + '</div><div id="plot-' + index + '" class="lesson-plot"></div></section>';
    main.innerHTML = '<div class="site-width site-content lesson-content' + extended + '"><a class="back-link" href="#/' + (isComparison ? "comparisons" : "catalog") + '">' + icon("back") + escapeText(t(isComparison ? "comparisons" : "catalog")) + '</a><div class="page-heading lesson-heading"><div><h1>' + escapeText(pick(descriptor.title)) + "</h1><p>" + escapeText(pick(descriptor.description)) + '</p></div><span class="group-label">' + escapeText(group) + '</span></div><div class="lesson-workspace"><div class="lesson-stage panel"><div class="plot-layout">' + items.map(plot).join("") + "</div>" + transport() + '</div><div class="lesson-rail">' + items.map(tracePanel).join("") + "</div>" + editor() + '</div><div class="complexity-grid">' + items.map((item) => isComparison ? '<div><h2 class="meta-heading">' + escapeText(pick(item.title)) + "</h2>" + complexity(item) + "</div>" : complexity(item)).join("") + "</div></div>";
    bindLesson();
    paint();
  }
  function maxStep() {
    return Math.max(...session.results.map((result) => result.frames.length - 1));
  }
  function frameAt(index) {
    const frames = session.results[index].frames;
    return frames[Math.min(position, frames.length - 1)];
  }
  function paint() {
    if (!session || !document.querySelector("#progress")) return;
    const max = maxStep();
    const finished = position === max;
    for (const index of session.items.keys()) {
      const frame = frameAt(index);
      const visual = document.querySelector("#plot-" + index);
      visual.style.setProperty("--travel", Math.min(325, 650 / speed) + "ms");
      paintPlot(visual, frame, t);
      if (session.items.length > 1 && frame.kind === "graph") {
        const rail = document.querySelector("#code-" + index).parentElement;
        rail.querySelector(".plot-notes")?.remove();
        rail.append(visual.querySelector(".plot-notes"));
      }
      const event = document.querySelector("#event-" + index);
      event.dataset.tone = frame.tone;
      event.textContent = t(...frame.event);
      for (const [line, code] of [...document.querySelector("#code-" + index).children].entries()) {
        code.classList.toggle("current", line === frame.line);
        if (line === frame.line) code.setAttribute("aria-current", "step");
        else code.removeAttribute("aria-current");
      }
      const metrics = document.querySelector("#metrics-" + index);
      metrics.innerHTML = frame.kind !== "bars" ? "" : "<span>" + escapeText(t("comparisonsCount")) + " <b>" + (frame.data.comparisons ?? 0) + "</b></span>" + (session.items[index].group === "sort" ? "<span>" + escapeText(t("movesCount")) + " <b>" + (frame.data.moves ?? 0) + "</b></span>" : "");
    }
    const progress = document.querySelector("#progress");
    progress.max = max;
    progress.value = position;
    progress.setAttribute("aria-valuetext", t("steps", position, max));
    document.querySelector("#step-count").textContent = t("steps", position, max);
    const play = document.querySelector("#play");
    const playIcon = playing ? "pause" : finished ? "reset" : "play";
    play.innerHTML = icon(playIcon) + "<span>" + escapeText(t(playing ? "pause" : finished ? "replay" : "play")) + "</span>";
    document.querySelector("#prev").setAttribute("aria-disabled", String(position === 0));
    document.querySelector("#step").setAttribute("aria-disabled", String(finished));
  }
  function announce(text) {
    announcer.textContent = text;
  }
  function stop() {
    playing = false;
    clearTimeout(timer);
  }
  function tick(direction, manual) {
    const next = Math.max(0, Math.min(maxStep(), position + direction));
    position = next;
    if (position === maxStep()) stop();
    paint();
    if (manual || !playing) {
      announce(t("steps", position, maxStep()) + ". " + session.items.map((item, index) => (session.items.length > 1 ? pick(item.title) + ": " : "") + t(...frameAt(index).event)).join(" "));
    }
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing) return;
    timer = setTimeout(() => {
      tick(1, false);
      schedule();
    }, 900 / speed);
  }
  function readForm() {
    const form = document.querySelector("#input-form");
    if (!form) return session.raw;
    return Object.fromEntries(fields(session.items[0]).map(([key, type]) => [key, type === "checkbox" ? form.elements[key].checked : form.elements[key].value]));
  }
  var errorFields = {
    errorNodes: "nodes",
    errorSource: "source",
    errorEdgeCount: "edges",
    errorEdge: "edges",
    errorDuplicateEdge: "edges",
    errorOperations: "operations",
    errorOperation: "operations",
    errorValues: "values",
    errorTarget: "target",
    errorPoints: "points",
    errorPoint: "points",
    errorText: "text"
  };
  function showError(error, focus = false) {
    const form = document.querySelector("#input-form");
    const target = form.elements[errorFields[error.key]];
    form.querySelector("#form-error").textContent = t(error.key ?? "loadError", ...error.args ?? []);
    if (target) {
      target.setAttribute("aria-invalid", "true");
      const help = fields(session.items[0]).find(([key]) => key === target.name)?.[2];
      target.setAttribute("aria-describedby", (help ? target.name + "-help " : "") + "form-error");
      if (focus) target.focus();
    }
  }
  function clearError() {
    const form = document.querySelector("#input-form");
    for (const element of form.querySelectorAll("[aria-invalid]")) {
      element.removeAttribute("aria-invalid");
      const help = fields(session.items[0]).find(([key]) => key === element.name)?.[2];
      if (help) element.setAttribute("aria-describedby", element.name + "-help");
      else element.removeAttribute("aria-describedby");
    }
    form.querySelector("#form-error").textContent = "";
    session.error = null;
  }
  function replaceInputs(raw) {
    const results = session.items.map((item) => run(item, raw));
    session.results = results;
    session.raw = raw;
    session.draft = null;
    position = 0;
    paint();
  }
  function bindLesson() {
    document.querySelector("#progress").addEventListener("input", (event) => {
      stop();
      tick(Number(event.target.value) - position, true);
    });
    const editor2 = document.querySelector("#editor");
    const activeSession = session;
    editor2.addEventListener("toggle", () => {
      activeSession.editorOpen = editor2.open;
    });
    const form = document.querySelector("#input-form");
    if (session.error) showError(session.error);
    form.addEventListener("input", () => {
      if (session.error) clearError();
      if (playing) {
        stop();
        paint();
        announce(t("paused", position));
      }
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      stop();
      clearError();
      try {
        replaceInputs(readForm());
        announce(t("applied"));
      } catch (error) {
        session.error = error;
        showError(error, true);
        paint();
      }
    });
    document.querySelector("#example").addEventListener("click", () => {
      stop();
      clearError();
      const raw = example(session.items[0]);
      for (const [key, type] of fields(session.items[0])) {
        if (type === "checkbox") form.elements[key].checked = raw[key];
        else form.elements[key].value = raw[key];
      }
      replaceInputs(raw);
      announce(t("exampleLoaded"));
    });
    document.querySelector("#shuffle")?.addEventListener("click", () => {
      stop();
      clearError();
      const values = session.raw.values.trim().split(/[\s,;]+/u);
      const before = values.join();
      for (let i = values.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [values[i], values[j]] = [values[j], values[i]];
      }
      if (values.join() === before) {
        const different = values.findIndex((value) => value !== values[0]);
        if (different > 0) [values[0], values[different]] = [values[different], values[0]];
      }
      const raw = { values: values.join(", ") };
      form.elements.values.value = raw.values;
      replaceInputs(raw);
      announce(t("shuffled"));
    });
    document.querySelector("#play").addEventListener("click", () => {
      if (playing) {
        stop();
        paint();
        announce(t("paused", position));
      } else {
        if (position === maxStep()) position = 0;
        playing = true;
        announce(t("playing"));
        if (position === 0) tick(1, false);
        else paint();
        schedule();
      }
    });
    for (const [control, direction] of [["prev", -1], ["step", 1]]) {
      document.querySelector("#" + control).addEventListener("click", (event) => {
        if (event.currentTarget.getAttribute("aria-disabled") === "true") return;
        stop();
        tick(direction, true);
      });
    }
    document.querySelector("#reset").addEventListener("click", () => {
      stop();
      position = 0;
      paint();
      announce(t("ready"));
    });
    document.querySelector("#speed").addEventListener("change", (event) => {
      speed = Number(event.target.value);
      schedule();
    });
  }
  function renderArticles(article2) {
    if (!article2) {
      main.innerHTML = '<div class="site-width site-content"><div class="page-heading"><h1>' + escapeText(t("articles")) + "</h1><p>" + escapeText(t("articlesIntro")) + '</p></div><div class="article-grid">' + articles.map((entry2) => '<a class="article-card panel" href="#/article/' + entry2.id + '"><div><h2>' + escapeText(pick(entry2.title)) + "</h2><p>" + escapeText(pick(entry2.description)) + "</p></div>" + icon("arrow") + "</a>").join("") + "</div></div>";
      return;
    }
    main.innerHTML = '<article class="site-width site-content reading"><a class="back-link" href="#/articles">' + icon("back") + escapeText(t("articles")) + '</a><div class="page-heading"><h1>' + escapeText(pick(article2.title)) + "</h1><p>" + escapeText(pick(article2.description)) + '</p></div><div class="reading-body">' + article2.sections.map(([title, text]) => "<section>" + heading("h2", pick(title)) + "<p>" + escapeText(pick(text)) + "</p></section>").join("") + "<section><h2>" + escapeText(t("related")) + '</h2><ul class="related-links">' + article2.links.map((id) => '<li><a href="' + lessonLink(byId[id]) + '">' + escapeText(pick(byId[id].title)) + "</a></li>").join("") + "</ul></section></div></article>";
  }
  function renderAbout() {
    main.innerHTML = '<article class="site-width site-content reading"><div class="page-heading"><h1>' + escapeText(t("aboutTitle")) + "</h1><p>" + escapeText(t("aboutLead")) + '</p></div><div class="reading-body">' + ["aboutUse", "aboutCosts", "aboutAccess", "aboutTech"].map((key) => "<section><h2>" + escapeText(t(key)) + "</h2><p>" + escapeText(t(key + "Text")) + "</p></section>").join("") + '<a class="button primary" href="#/catalog">' + escapeText(t("heroAction")) + icon("arrow") + "</a></div></article>";
  }
  var observer;
  function render(navigating) {
    observer?.disconnect();
    const next = route();
    if (next.key !== currentRoute?.key) {
      stop();
      session = null;
    }
    currentRoute = next;
    t = translator(lang);
    languageIndex = lang === "en" ? 1 : 0;
    document.documentElement.lang = lang;
    document.querySelector('meta[name="description"]').content = t("heroText");
    layout();
    switch (next.type) {
      case "home":
      case "catalog":
        renderHome(next.type === "catalog");
        break;
      case "learn":
      case "compare":
        renderLesson();
        break;
      case "comparisons":
        main.innerHTML = '<div class="site-width site-content comparisons-page"><div class="page-heading"><h1>' + escapeText(t("comparisons")) + "</h1></div>" + comparisonSection() + "</div>";
        break;
      case "articles":
      case "article":
        renderArticles(next.article);
        break;
      case "about":
        renderAbout();
        break;
      default:
        main.innerHTML = '<div class="site-width site-content page-heading"><h1>' + escapeText(t("missing")) + '</h1><a class="button primary" href="#/catalog">' + escapeText(t("backCatalog")) + "</a></div>";
    }
    if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      observer = new IntersectionObserver((entries) => {
        for (const entry2 of entries) {
          if (entry2.isIntersecting) entry2.target.classList.add("entered");
          else entry2.target.classList.remove("entered");
        }
      });
      main.querySelectorAll(".catalog-grid, .comparison-section, .lesson-workspace").forEach((el) => observer.observe(el));
    }
    document.title = (main.querySelector("h1")?.textContent ?? t("heroTitle")) + " · Traza";
    if (navigating) {
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    }
  }
  skip.addEventListener("click", (event) => {
    event.preventDefault();
    main.focus();
  });
  window.addEventListener("hashchange", () => render(true));
  systemTheme.addEventListener("change", setTheme);
  render(false);
})();
