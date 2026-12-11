export const pipelineStages = [
  {
    id: "developer",
    label: "Developer",
    icon: "code",
    color: "#00D4FF",
    explanation:
      "Everything starts here — writing application code and infrastructure configuration locally, then committing it with Git.",
    log: "$ git commit -m 'feat: update service config' && git push origin main",
  },
  {
    id: "github",
    label: "GitHub Repository",
    icon: "siGithub",
    color: "#FFFFFF",
    explanation:
      "The code lands in a GitHub repository — the single source of truth. A push to the repo triggers the CI/CD pipeline.",
    log: "→ webhook received: push to main by @prasanna1603-del",
  },
  {
    id: "jenkins",
    label: "Jenkins CI/CD",
    icon: "siJenkins",
    color: "#D24939",
    explanation:
      "Jenkins picks up the change and runs the pipeline defined in the Jenkinsfile — checkout, build and deploy stages execute in order.",
    log: "Pipeline RobotShop-CI #42 — stage Checkout: SUCCESS",
  },
  {
    id: "build",
    label: "Docker Image Build",
    icon: "siDocker",
    color: "#2496ED",
    explanation:
      "Jenkins builds a Docker image for each service — the application is packaged with everything it needs to run anywhere.",
    log: "$ docker build -t robot-shop/web:latest .",
  },
  {
    id: "container",
    label: "Docker Container",
    icon: "box",
    color: "#2496ED",
    explanation:
      "Docker Compose starts the containers from the built images on the target Linux server — one container per microservice.",
    log: "$ docker-compose up -d  →  7 containers running",
  },
  {
    id: "ec2",
    label: "AWS EC2 Deployment",
    icon: "aws",
    color: "#FF9900",
    explanation:
      "Everything runs on an AWS EC2 instance — a virtual server in the cloud, reachable over SSH for monitoring and troubleshooting.",
    log: "$ ssh ec2-user@<ec2-instance> — connection established",
  },
  {
    id: "running",
    label: "Application Running",
    icon: "check",
    color: "#00FFA3",
    explanation:
      "The Robot Shop application is live and verified in a web browser — automated end-to-end, replacing manual deployment steps.",
    log: "✓ health check passed — application verified in browser",
  },
];

export const awsComponents = [
  {
    id: "cloudfront",
    name: "CloudFront",
    icon: "globe",
    x: 24, y: 16,
    description: "AWS content delivery network — caches content at edge locations close to users so it loads faster.",
  },
  {
    id: "alb",
    name: "Load Balancer",
    icon: "scale",
    x: 44, y: 16,
    description: "Elastic Load Balancing distributes incoming traffic across multiple targets, like EC2 instances, in one or more Availability Zones.",
  },
  {
    id: "ec2",
    name: "EC2 + Auto Scaling",
    icon: "aws",
    x: 58, y: 40,
    description: "EC2 provides the virtual servers running the application. Auto Scaling adds or removes instances automatically as demand changes.",
  },
  {
    id: "rds",
    name: "RDS",
    icon: "database",
    x: 82, y: 40,
    description: "Amazon RDS is a managed relational database service — provisioning, patching and backups are handled by AWS.",
  },
  {
    id: "s3",
    name: "S3",
    icon: "archive",
    x: 13, y: 44,
    description: "Amazon S3 is object storage — durable, scalable storage for files, backups and static assets.",
  },
  {
    id: "iam",
    name: "IAM",
    icon: "shield",
    x: 24, y: 70,
    description: "AWS IAM controls who and what can do what — users, roles and permissions across every AWS service.",
  },
  {
    id: "cloudwatch",
    name: "CloudWatch",
    icon: "activity",
    x: 46, y: 70,
    description: "Amazon CloudWatch collects metrics, logs and alarms — the observability layer for the whole infrastructure.",
  },
  {
    id: "vpc",
    name: "VPC",
    icon: "network",
    x: 63, y: 88,
    description: "Amazon VPC is your own isolated network in AWS — subnets, route tables and security groups define what can talk to what.",
  },
];

export const connections = [
  { from: "cloudfront", to: "alb" },
  { from: "alb", to: "ec2" },
  { from: "ec2", to: "rds" },
  { from: "alb", to: "s3" },
  { from: "iam", to: "ec2", dashed: true },
  { from: "cloudwatch", to: "ec2", dashed: true },
  { from: "vpc", to: "cloudwatch", dashed: true },
];
