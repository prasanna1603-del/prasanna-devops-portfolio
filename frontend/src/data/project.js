export const projects = [
  {
    id: "robot-shop",
    title: "Robot Shop Microservices CI/CD Pipeline",
    tagline: "Automated multi-container microservices deployment on AWS EC2",
    technologies: ["AWS EC2", "Jenkins", "Git", "GitHub", "Docker", "Docker Compose", "Linux"],
    description:
      "Implemented a Jenkins CI/CD pipeline to automate the deployment of a Robot Shop microservices application on AWS EC2.",
    contributions: [
      "Set up a Jenkins CI/CD pipeline that pulls code from GitHub, builds Docker images, and deploys the Robot Shop application to an AWS EC2 instance.",
      "Used Docker Compose to run the multi-container Robot Shop application on a Linux server.",
      "Created pipeline stages for code checkout, image build, and deployment, replacing manual deployment steps.",
      "Troubleshot basic issues such as SSH connection errors, Docker problems, and low disk space.",
      "Verified the deployed application by opening it in a web browser.",
    ],
    architecture: [
      { stage: "GitHub", note: "Source code repository that triggers the pipeline" },
      { stage: "Jenkins", note: "Runs the CI/CD pipeline stages: checkout, build, deploy" },
      { stage: "Docker Build", note: "Builds images for the Robot Shop microservices" },
      { stage: "Docker Compose", note: "Runs the multi-container app on the Linux server" },
      { stage: "AWS EC2", note: "Target instance where the application runs" },
    ],
    // Configurable placeholder — replace with the real repository URL when available.
    githubUrl: "https://github.com/prasanna1603-del",
  },
];

export const marqueeItems = [
  "AWS EC2", "S3", "CLOUDFRONT", "DOCKER", "KUBERNETES", "JENKINS CI/CD",
  "TERRAFORM", "ANSIBLE", "LINUX", "GIT & GITHUB", "PROMETHEUS", "GRAFANA",
  "SPLUNK", "CLOUDWATCH", "LAMBDA", "CLOUDFORMATION", "IAM", "VPC", "GENERATIVE AI",
];
