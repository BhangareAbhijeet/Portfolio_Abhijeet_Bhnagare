export const projects = [
  {
    number: "01",
    title: "OpinionHub",
    subtitle: "Community polling platform",
    description:
      "A full-stack space for creating polls, sharing questions, and seeing community opinion in real time.",
    details:
      "Built registration and login, poll creation, voting, and results flows. JWT authentication and Spring Security protect user-specific operations, with Spring Data JPA and MySQL supporting a layered REST API.",
    tech: ["Java", "Spring Boot", "Spring Security", "JWT", "React", "MySQL"],
    repository: "https://github.com/BhangareAbhijeet/poll-system",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=75",
    kind: "poll",
  },
  {
    number: "02",
    title: "EazyBank",
    subtitle: "Banking application",
    description:
      "A focused banking backend for account management, designed around clear boundaries and dependable API behavior.",
    details:
      "Account endpoints support create, retrieve, update, and delete operations. The application uses controller, service, and repository layers, with DTO mapping, request validation, and centralized exception handling.",
    tech: ["Java 17", "Spring Boot", "Spring MVC", "JPA", "Hibernate", "H2"],
    repository: "https://github.com/BhangareAbhijeet/Eazybank_Microservices",
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=900&q=75",
    kind: "bank",
  },
  {
    number: "03",
    title: "Payment Gateway",
    subtitle: "Razorpay-inspired backend",
    description:
      "A payment platform backend exploring the reliability patterns behind money movement.",
    details:
      "Backend modules cover merchants, orders, payments, refunds, settlements, transactions, and webhooks, with transactional processing, idempotency checks, reconciliation, ledger operations, and Kafka-based outbox publishing.",
    tech: ["Java 21", "Spring Boot", "JPA", "MySQL", "Apache Kafka"],
    repository:
      "https://github.com/BhangareAbhijeet/razorpay-clone-from-scratch",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=75",
    kind: "payments",
  },
];
