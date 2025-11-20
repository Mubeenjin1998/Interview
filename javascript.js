// const threshold = 100; // include only customers with totalSpent > 100
// const topN = 3;
// You are given an array of customer objects. Each customer has an id, name,
//  and an array of orders. Each order is an array of items; each item has name and price.

// Write a single chained solution using map, filter, and reduce (you may use them multiple times) to 
//produce the list of top customers who spent more than a given threshold. For each qualifying customer, return an object with:

// id — original id

// name — uppercase name

// totalSpent — total money spent (sum of all item prices)

// avgItemPrice — average price per item (rounded to two decimals)

// orderCount — number of orders they made

// Finally, sort the resulting array by totalSpent descending and return the top N.

// Write code that:

// is functional (uses map / filter / reduce),

// handles customers with zero orders or empty item lists,


// is readable and efficient.
const customers = [
  { id: 1, name: 'Alice', orders: [
      [{ name: 'Pen', price: 10 }, { name: 'Notebook', price: 50 }],
      [{ name: 'Bag', price: 400 }]
    ]
  },
  { id: 2, name: 'Bob', orders: [
      [{ name: 'Shoes', price: 200 }],
      [{ name: 'Socks', price: 20 }, { name: 'Shirt', price: 500 }]
    ]
  },
  { id: 3, name: 'Cara', orders: [] },
  { id: 4, name: 'Dan', orders: [
      [{ name: 'Mug', price: 150 }]
    ]
  },
];

// [
//   { id: 2, name: 'BOB', totalSpent: 720, avgItemPrice: 240.00, orderCount: 2 },
//   { id: 1, name: 'ALICE', totalSpent: 460, avgItemPrice: 153.33, orderCount: 2 },
//   { id: 4, name: 'DAN', totalSpent: 150, avgItemPrice: 150.00, orderCount: 1 }
// ]
1. Performance & Optimization
"In your solution, you're iterating over the customers array multiple times (map, filter, sort). How would you optimize this if you had 100,000 customers? Would you consider a different approach, and what trade-offs would you make between readability and performance?"
What they're testing: Understanding of time complexity, Big O notation, ability to balance functional programming principles with performance concerns, knowledge of streaming or chunking for large datasets.

2. Error Handling & Edge Cases
"What happens if one of the items in an order has a null or undefined price? How would you handle malformed data in a production environment? Should this function throw an error, skip the item, or use a default value? Walk me through your reasoning."
What they're testing: Defensive programming, production-ready code mentality, understanding of error boundaries, ability to make architectural decisions about data validation.

3. Functional Programming Deep Dive
"You used reduce to calculate totalSpent. Can you explain why reduce is preferred over a traditional for loop here? Also, how would you use reduce to calculate both totalSpent and avgItemPrice in a single pass instead of multiple iterations?"
What they're testing: Deep understanding of functional programming concepts, ability to optimize nested iterations, knowledge of accumulator patterns in reduce.

4. Async/Real-World Scenario
"Imagine the customers data comes from a MongoDB database, and each customer's orders need to be fetched from a separate microservice API. How would you modify this solution to work asynchronously? What patterns would you use (Promise.all, async/await, streams)? How would you handle partial failures?"
What they're testing: Experience with async patterns, understanding of Promise concurrency, knowledge of error handling in distributed systems, practical Node.js experience.

5. Testing & Code Quality
"How would you write unit tests for this function? What specific test cases would you create? Also, if this code fails in production and you see avgItemPrice: NaN in the output, what would be your debugging approach and how would you prevent this?"
What they're testing: Testing methodology, understanding of edge cases (division by zero when totalItems = 0), debugging skills, knowledge of testing frameworks (Jest, Mocha), ability to write maintainable code.

Bonus Follow-up Question:
"If requirements changed and you needed to add a mostExpensiveItem field showing the priciest single item each customer bought, how would you modify your chain without breaking the existing structure?"
What they're testing: Code extensibility, ability to refactor cleanly, understanding of immutability in functional programming


const threshold = 100; 
const topN = 3;

const result = customers.map((customer)=>{
    return {
        id:customer.id,
        name:customer.name,
        totalspent:customer.orders.flat().reduce((acc,item)=>acc+item.price,0),
        avgitemprice:customer.orders.flat().reduce((acc,item)=>acc+item.price,0)/customer.orders.flat().length,
        ordercount:customer.orders.length
    }
})

const finalresult = result.filter((customer)=>customer.totalspent > threshold).sort((a,b)=>b.totalspent-a.totalspent).slice(0,topN)

console.log(finalresult)

//=========================================================================
const inventory = [
  {
    categoryId: 1,
    categoryName: 'Electronics',
    products: [
      { sku: 'LAP001', name: 'Laptop', stock: 5, price: 1200, sales: [10, 5, 8] },
      { sku: 'PHN001', name: 'Phone', stock: 0, price: 800, sales: [20, 15, 25] }
    ]
  },
  {
    categoryId: 2,
    categoryName: 'Clothing',
    products: [
      { sku: 'SHT001', name: 'Shirt', stock: 50, price: 30, sales: [100, 80, 90] },
      { sku: 'PNT001', name: 'Pants', stock: 20, price: 50, sales: [] }
    ]
  },
  {
    categoryId: 3,
    categoryName: 'Books',
    products: []
  }
];

// Using map/filter/reduce, create a report with:
// - categoryName (uppercase)
// - totalRevenue (sum of price * total sales for all products)
// - avgStockLevel (average stock across products)
// - outOfStockCount (number of products with stock === 0)
// - bestSeller (product with highest total sales, or null if no sales)
// Filter categories with totalRevenue > 1000, sort by totalRevenue descending



//=======================================================const students = [
  {
    id: 101,
    name: 'John',
    courses: [
      { code: 'CS101', credits: 3, grades: [85, 90, 88] },
      { code: 'MATH201', credits: 4, grades: [75, 80] }
    ]
  },
  {
    id: 102,
    name: 'Sarah',
    courses: [
      { code: 'CS101', credits: 3, grades: [95, 92, 98, 90] },
      { code: 'PHY101', credits: 3, grades: [] }
    ]
  },
  {
    id: 103,
    name: 'Mike',
    courses: []
  }
];

// Create a report with:
// - studentId
// - name (title case)
// - gpa (weighted average: sum of (course average * credits) / total credits)
// - totalCredits
// - courseCount
// - hasIncompletes (true if any course has no grades)
// Filter students with GPA >= 3.0, return top 5 by GPA

///===========================================================================
const transactions = [
  {
    userId: 'U001',
    userName: 'Alice Johnson',
    purchases: [
      {
        date: '2024-01-15',
        items: [
          { product: 'Laptop', quantity: 1, price: 1200, discount: 0.1 },
          { product: 'Mouse', quantity: 2, price: 25, discount: 0 }
        ]
      },
      {
        date: '2024-02-20',
        items: [
          { product: 'Keyboard', quantity: 1, price: 80, discount: 0.15 }
        ]
      }
    ]
  },
  {
    userId: 'U002',
    userName: 'Bob Smith',
    purchases: [
      {
        date: '2024-01-10',
        items: []
      }
    ]
  },
  {
    userId: 'U003',
    userName: 'Carol White',
    purchases: []
  }
];

// Calculate for each user:
// - userId
// - userName (uppercase)
// - totalSpent (sum of: quantity * price * (1 - discount))
// - totalItems (total quantity across all purchases)
// - avgOrderValue (totalSpent / number of non-empty purchases)
// - totalDiscount (sum of: quantity * price * discount)
// Filter users who spent > $500, return top 10 by totalSpent


//====================================================

const departments = [
  {
    deptId: 'D001',
    deptName: 'Engineering',
    employees: [
      {
        empId: 'E001',
        name: 'Alice',
        salary: 120000,
        projects: [
          { name: 'Project A', hoursLogged: [40, 35, 42] },
          { name: 'Project B', hoursLogged: [20, 25] }
        ]
      },
      {
        empId: 'E002',
        name: 'Bob',
        salary: 95000,
        projects: []
      }
    ]
  },
  {
    deptId: 'D002',
    deptName: 'Marketing',
    employees: [
      {
        empId: 'E003',
        name: 'Carol',
        salary: 85000,
        projects: [
          { name: 'Campaign X', hoursLogged: [30, 28, 35, 40] }
        ]
      }
    ]
  },
  {
    deptId: 'D003',
    deptName: 'HR',
    employees: []
  }
];

// Create report for each department:
// - deptName (uppercase)
// - employeeCount
// - totalPayroll (sum of all salaries)
// - avgSalary
// - totalHoursLogged (sum of all hours from all projects)
// - avgHoursPerEmployee
// - mostActiveEmployee (employee with most total hours, or null)
// Filter departments with employeeCount > 0, sort by totalPayroll descending


//=============================================
const members = [
  {
    memberId: 'M001',
    name: 'John Doe',
    borrowHistory: [
      {
        month: '2024-01',
        books: [
          { title: 'JavaScript Guide', daysKept: 14, fine: 0 },
          { title: 'Node.js Basics', daysKept: 21, fine: 5 }
        ]
      },
      {
        month: '2024-02',
        books: [
          { title: 'React Patterns', daysKept: 7, fine: 0 }
        ]
      }
    ]
  },
  {
    memberId: 'M002',
    name: 'Jane Smith',
    borrowHistory: [
      {
        month: '2024-01',
        books: []
      }
    ]
  },
  {
    memberId: 'M003',
    name: 'Mike Brown',
    borrowHistory: []
  }
];

// Generate report for each member:
// - memberId
// - name (title case: first letter uppercase)
// - totalBooksBorrowed
// - totalFines
// - avgDaysKept (average across all books)
// - monthsActive (number of months with at least 1 book borrowed)
// - hasOverdueHistory (true if any fine > 0)
// Filter members with totalBooksBorrowed >= 2, sort by totalFines descending, return top 10