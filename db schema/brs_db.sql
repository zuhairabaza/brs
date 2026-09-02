-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 02, 2026 at 09:27 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `bayanonl_brs_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `academic_terms`
--

CREATE TABLE `academic_terms` (
  `id` int(10) UNSIGNED NOT NULL,
  `academic_year_id` int(10) UNSIGNED NOT NULL,
  `name_ar` varchar(100) NOT NULL,
  `term_order` int(10) UNSIGNED DEFAULT 1,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `exams_start_date` date DEFAULT NULL,
  `exams_end_date` date DEFAULT NULL,
  `makeup_exams_start_date` date DEFAULT NULL,
  `makeup_exams_end_date` date DEFAULT NULL,
  `results_date` date DEFAULT NULL,
  `registration_start` date DEFAULT NULL,
  `registration_end` date DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 0,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `academic_terms`
--

INSERT INTO `academic_terms` (`id`, `academic_year_id`, `name_ar`, `term_order`, `start_date`, `end_date`, `exams_start_date`, `exams_end_date`, `makeup_exams_start_date`, `makeup_exams_end_date`, `results_date`, `registration_start`, `registration_end`, `is_active`, `notes`, `created_at`, `updated_at`) VALUES
(2, 2, 'الفصل الدراسي الأول', 1, '2026-08-15', '2026-11-30', '2026-11-14', '2026-11-30', '2027-05-21', '2027-06-05', '2027-07-21', '2026-08-01', '2026-08-13', 0, NULL, '2026-08-21 14:25:24', '2026-08-21 14:25:24');

-- --------------------------------------------------------

--
-- Table structure for table `academic_years`
--

CREATE TABLE `academic_years` (
  `id` int(10) UNSIGNED NOT NULL,
  `name_ar` varchar(100) NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `is_active` tinyint(1) DEFAULT 0,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `academic_years`
--

INSERT INTO `academic_years` (`id`, `name_ar`, `start_date`, `end_date`, `is_active`, `notes`, `created_at`, `updated_at`) VALUES
(2, '2025-2026', '2026-08-15', '2027-06-21', 1, NULL, '2026-08-21 14:16:43', '2026-08-21 14:16:43');

-- --------------------------------------------------------

--
-- Table structure for table `assignment_instructors`
--

CREATE TABLE `assignment_instructors` (
  `id` int(10) UNSIGNED NOT NULL,
  `assignment_id` int(10) UNSIGNED NOT NULL,
  `instructor_id` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `assignment_instructors`
--

INSERT INTO `assignment_instructors` (`id`, `assignment_id`, `instructor_id`) VALUES
(8, 13, 1),
(9, 16, 9),
(10, 17, 9),
(11, 18, 2),
(12, 19, 4),
(13, 20, 6);

-- --------------------------------------------------------

--
-- Table structure for table `assignment_tas`
--

CREATE TABLE `assignment_tas` (
  `id` int(10) UNSIGNED NOT NULL,
  `assignment_id` int(10) UNSIGNED NOT NULL,
  `ta_id` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `assignment_tas`
--

INSERT INTO `assignment_tas` (`id`, `assignment_id`, `ta_id`) VALUES
(4, 18, 3),
(5, 20, 2);

-- --------------------------------------------------------

--
-- Table structure for table `audit_logs`
--

CREATE TABLE `audit_logs` (
  `id` int(10) UNSIGNED NOT NULL,
  `user_name` varchar(255) DEFAULT 'system',
  `action` varchar(50) NOT NULL,
  `entity_type` varchar(100) NOT NULL,
  `entity_id` int(10) UNSIGNED DEFAULT NULL,
  `details` longtext DEFAULT NULL CHECK (json_valid(`details`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `audit_logs`
--

INSERT INTO `audit_logs` (`id`, `user_name`, `action`, `entity_type`, `entity_id`, `details`, `created_at`) VALUES
(1, 'system', 'POST', 'curriculum-plans', 1, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":9,\"level_id\":1,\"version_year\":2026,\"semester\":1}}', '2026-08-21 14:32:46'),
(2, 'system', 'POST', 'courses', 1, '{\"url\":\"/api/curriculum-plans/1/courses\",\"body\":{\"course_id\":38,\"credits\":2,\"course_type\":\"theory\"}}', '2026-08-21 14:34:18'),
(3, 'system', 'POST', 'courses', 2, '{\"url\":\"/api/curriculum-plans/1/courses\",\"body\":{\"course_id\":28,\"credits\":2,\"course_type\":\"theory\"}}', '2026-08-21 17:45:34'),
(4, 'system', 'POST', 'courses', 3, '{\"url\":\"/api/curriculum-plans/1/courses\",\"body\":{\"course_id\":30,\"credits\":2,\"course_type\":\"theory\"}}', '2026-08-21 17:45:56'),
(5, 'system', 'POST', 'courses', 4, '{\"url\":\"/api/curriculum-plans/1/courses\",\"body\":{\"course_id\":32,\"credits\":3,\"course_type\":\"both\"}}', '2026-08-21 17:46:13'),
(6, 'system', 'POST', 'courses', 5, '{\"url\":\"/api/curriculum-plans/1/courses\",\"body\":{\"course_id\":36,\"credits\":3,\"course_type\":\"both\"}}', '2026-08-21 17:46:31'),
(7, 'system', 'POST', 'courses', 6, '{\"url\":\"/api/curriculum-plans/1/courses\",\"body\":{\"course_id\":35,\"credits\":3,\"course_type\":\"theory\"}}', '2026-08-21 17:47:14'),
(8, 'system', 'DELETE', '4', 1, '{\"url\":\"/api/curriculum-plans/1/courses/4\"}', '2026-08-21 17:47:23'),
(9, 'system', 'POST', 'courses', 7, '{\"url\":\"/api/curriculum-plans/1/courses\",\"body\":{\"course_id\":1,\"credits\":3,\"course_type\":\"both\"}}', '2026-08-21 17:47:43'),
(10, 'system', 'POST', 'cohorts', 1, '{\"url\":\"/api/cohorts\",\"body\":{\"plan_id\":1,\"name\":\"BBE1\",\"academic_year\":2026,\"semester\":1}}', '2026-08-21 17:49:29'),
(11, 'system', 'POST', 'assignments', 1, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":1,\"course_id\":38,\"teaching_mode\":\"platform\",\"instructor_ids\":[],\"ta_ids\":[]}}', '2026-08-21 17:50:03'),
(12, 'system', 'POST', 'assignments', 2, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":1,\"course_id\":28,\"teaching_mode\":\"platform\",\"instructor_ids\":[],\"ta_ids\":[]}}', '2026-08-21 17:50:15'),
(13, 'system', 'POST', 'assignments', 3, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":1,\"course_id\":30,\"teaching_mode\":\"on_site\",\"instructor_ids\":[5],\"ta_ids\":[]}}', '2026-08-21 17:50:48'),
(14, 'system', 'POST', 'assignments', 4, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":1,\"course_id\":36,\"teaching_mode\":\"on_site\",\"instructor_ids\":[4],\"ta_ids\":[2]}}', '2026-08-21 17:51:07'),
(15, 'system', 'POST', 'assignments', 5, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":1,\"course_id\":35,\"teaching_mode\":\"on_site\",\"instructor_ids\":[7],\"ta_ids\":[]}}', '2026-08-21 17:51:22'),
(16, 'system', 'POST', 'assignments', 6, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":1,\"course_id\":1,\"teaching_mode\":\"on_site\",\"instructor_ids\":[2],\"ta_ids\":[3]}}', '2026-08-21 17:51:35'),
(17, 'system', 'POST', 'courses', 8, '{\"url\":\"/api/curriculum-plans/1/courses\",\"body\":{\"course_id\":33,\"credits\":3,\"course_type\":\"theory\"}}', '2026-08-21 17:52:41'),
(18, 'system', 'POST', 'courses', 9, '{\"url\":\"/api/curriculum-plans/1/courses\",\"body\":{\"course_id\":34,\"credits\":3,\"course_type\":\"theory\"}}', '2026-08-21 17:52:57'),
(19, 'system', 'POST', 'courses', 10, '{\"url\":\"/api/curriculum-plans/1/courses\",\"body\":{\"credits\":3,\"course_id\":2,\"course_type\":\"theory\"}}', '2026-08-21 18:00:56'),
(20, 'system', 'DELETE', '10', 1, '{\"url\":\"/api/curriculum-plans/1/courses/10\"}', '2026-08-21 18:01:06'),
(21, 'system', 'POST', 'instructors', 9, '{\"url\":\"/api/instructors\",\"body\":{\"title\":\"د.\",\"first_name\":\"احمد\",\"last_name\":\"محمد نجيب\",\"email\":\"Ahmed@gmail.com\"}}', '2026-08-21 18:04:47'),
(22, 'system', 'POST', 'assignments', 7, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":1,\"course_id\":33,\"teaching_mode\":\"on_site\",\"instructor_ids\":[9],\"ta_ids\":[]}}', '2026-08-21 18:05:17'),
(23, 'system', 'POST', 'assignments', 8, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":1,\"course_id\":34,\"teaching_mode\":\"on_site\",\"instructor_ids\":[9],\"ta_ids\":[]}}', '2026-08-21 18:05:37'),
(24, 'system', 'POST', 'bulk', NULL, '{\"url\":\"/api/lecture-schedules/bulk\",\"body\":{\"records\":[{\"assignment_id\":7,\"day_of_week\":\"Saturday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\"},{\"assignment_id\":8,\"day_of_week\":\"Saturday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"1\"},{\"assignment_id\":2,\"day_of_week\":\"Saturday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"1\"},{\"assignment_id\":1,\"day_of_week\":\"Saturday\",\"start_time\":\"14:00\",\"end_time\":\"16:00\",\"room\":\"1\"},{\"assignment_id\":6,\"day_of_week\":\"Sunday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"الكبرى\"},{\"assignment_id\":5,\"day_of_week\":\"Sunday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"1\"},{\"assignment_id\":3,\"day_of_week\":\"Monday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"الكبري\"},{\"assignment_id\":4,\"day_of_week\":\"Tuesday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"الكبري\"}]}}', '2026-08-21 18:08:10'),
(25, 'system', 'POST', 'attendance', 1, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":7,\"date\":\"2026-08-15\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-21 18:08:47'),
(26, 'system', 'POST', 'attendance', 2, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":8,\"date\":\"2026-08-15\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-21 18:09:04'),
(27, 'system', 'POST', 'attendance', 3, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":6,\"date\":\"2026-08-15\",\"status\":\"excused\",\"notes\":\"\"}}', '2026-08-21 18:09:33'),
(28, 'system', 'PUT', '1', 1, '{\"url\":\"/api/attendance/1\",\"body\":{\"date\":\"2026-08-15\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-21 18:11:05'),
(29, 'system', 'PUT', '1', 1, '{\"url\":\"/api/attendance/1\",\"body\":{\"date\":\"2026-08-16\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-21 18:11:21'),
(30, 'system', 'PUT', '1', 1, '{\"url\":\"/api/attendance/1\",\"body\":{\"date\":\"2026-08-15\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-21 18:11:37'),
(31, 'system', 'PUT', '3', 3, '{\"url\":\"/api/attendance/3\",\"body\":{\"date\":\"2026-08-16\",\"status\":\"excused\",\"notes\":\"\"}}', '2026-08-21 18:11:51'),
(32, 'system', 'POST', 'attendance', 4, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":5,\"date\":\"2026-08-16\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-21 18:12:30'),
(33, 'system', 'POST', 'attendance', 5, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":3,\"date\":\"2026-08-17\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-21 18:13:12'),
(34, 'system', 'POST', 'attendance', 6, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":4,\"date\":\"2026-08-17\",\"status\":\"absent\",\"notes\":\"\"}}', '2026-08-21 18:13:39'),
(35, 'system', 'POST', 'attendance', 7, '{\"url\":\"/api/attendance\",\"body\":{\"date\":\"2026-08-15\",\"status\":\"present\",\"lectures_delivered\":2,\"assignment_id\":1}}', '2026-08-21 18:31:10'),
(36, 'system', 'POST', 'attendance', 8, '{\"url\":\"/api/attendance\",\"body\":{\"date\":\"2026-08-17\",\"status\":\"present\",\"lectures_delivered\":2,\"assignment_id\":1}}', '2026-08-21 18:31:10'),
(37, 'system', 'POST', 'attendance', 9, '{\"url\":\"/api/attendance\",\"body\":{\"date\":\"2026-08-16\",\"status\":\"late\",\"lectures_delivered\":1,\"assignment_id\":2}}', '2026-08-21 18:31:10'),
(38, 'system', 'POST', 'attendance', 10, '{\"url\":\"/api/attendance\",\"body\":{\"date\":\"2026-08-16\",\"status\":\"absent\",\"lectures_delivered\":0,\"assignment_id\":3}}', '2026-08-21 18:31:10'),
(39, 'system', 'POST', 'attendance', 11, '{\"url\":\"/api/attendance\",\"body\":{\"date\":\"2026-08-18\",\"status\":\"present\",\"lectures_delivered\":1,\"assignment_id\":4}}', '2026-08-21 18:31:10'),
(40, 'system', 'POST', 'attendance', 12, '{\"url\":\"/api/attendance\",\"body\":{\"date\":\"2026-08-19\",\"status\":\"present\",\"lectures_delivered\":3,\"assignment_id\":6}}', '2026-08-21 18:31:10'),
(41, 'system', 'POST', 'attendance', 22, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":7,\"date\":\"2026-08-22\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-22 10:32:24'),
(42, 'system', 'POST', 'attendance', 23, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":8,\"date\":\"2026-08-22\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-22 10:32:35'),
(43, 'system', 'DELETE', '22', 22, '{\"url\":\"/api/attendance/22\"}', '2026-08-22 12:24:26'),
(44, 'system', 'DELETE', '23', 23, '{\"url\":\"/api/attendance/23\"}', '2026-08-22 12:24:29'),
(45, 'system', 'DELETE', '11', 11, '{\"url\":\"/api/attendance/11\"}', '2026-08-22 12:24:40'),
(46, 'system', 'DELETE', '5', 5, '{\"url\":\"/api/attendance/5\"}', '2026-08-22 12:24:44'),
(47, 'system', 'DELETE', '6', 6, '{\"url\":\"/api/attendance/6\"}', '2026-08-22 12:24:46'),
(48, 'system', 'DELETE', '8', 8, '{\"url\":\"/api/attendance/8\"}', '2026-08-22 12:24:49'),
(49, 'system', 'DELETE', '4', 4, '{\"url\":\"/api/attendance/4\"}', '2026-08-22 12:24:52'),
(50, 'system', 'DELETE', '9', 9, '{\"url\":\"/api/attendance/9\"}', '2026-08-22 12:24:55'),
(51, 'system', 'DELETE', '10', 10, '{\"url\":\"/api/attendance/10\"}', '2026-08-22 12:24:57'),
(52, 'system', 'DELETE', '1', 1, '{\"url\":\"/api/attendance/1\"}', '2026-08-22 12:25:00'),
(53, 'system', 'DELETE', '2', 2, '{\"url\":\"/api/attendance/2\"}', '2026-08-22 12:25:04'),
(54, 'system', 'DELETE', '7', 7, '{\"url\":\"/api/attendance/7\"}', '2026-08-22 12:25:07'),
(55, 'system', 'DELETE', '1,2,3,4,6,7,8', NULL, '{\"url\":\"/api/lecture-schedules/bulk/1,2,3,4,6,7,8\"}', '2026-08-22 12:25:35'),
(56, 'system', 'POST', 'assignments', 12, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":1,\"course_id\":1,\"teaching_mode\":\"on_site\",\"instructor_ids\":[2],\"ta_ids\":[3]}}', '2026-08-22 13:11:45'),
(57, 'system', 'DELETE', '1', 1, '{\"url\":\"/api/curriculum-plans/1/courses/1\"}', '2026-08-22 13:17:41'),
(58, 'system', 'POST', 'courses', 11, '{\"url\":\"/api/curriculum-plans/1/courses\",\"body\":{\"course_id\":29,\"credits\":2,\"course_type\":\"theory\"}}', '2026-08-22 13:18:03'),
(59, 'system', 'PUT', '1', 1, '{\"url\":\"/api/curriculum-plans/1\",\"body\":{\"department_id\":9,\"level_id\":1,\"version_year\":2026,\"semester\":1}}', '2026-08-22 13:18:42'),
(60, 'system', 'DELETE', '1', 1, '{\"url\":\"/api/assignments/1\"}', '2026-08-22 13:19:32'),
(61, 'system', 'DELETE', '1', 1, '{\"url\":\"/api/curriculum-plans/1\"}', '2026-08-22 13:19:59'),
(62, 'system', 'POST', 'curriculum-plans', 3, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":9,\"level_id\":1,\"version_year\":2026,\"semester\":1}}', '2026-08-22 13:46:25'),
(63, 'system', 'POST', 'courses', 12, '{\"url\":\"/api/curriculum-plans/3/courses\",\"body\":{\"course_id\":30,\"credits\":2,\"course_type\":\"theory\"}}', '2026-08-22 13:46:57'),
(64, 'system', 'POST', 'courses', 13, '{\"url\":\"/api/curriculum-plans/3/courses\",\"body\":{\"course_id\":29,\"credits\":2,\"course_type\":\"theory\"}}', '2026-08-22 13:47:12'),
(65, 'system', 'POST', 'courses', 14, '{\"url\":\"/api/curriculum-plans/3/courses\",\"body\":{\"course_id\":28,\"credits\":2,\"course_type\":\"theory\"}}', '2026-08-22 13:47:27'),
(66, 'system', 'POST', 'courses', 15, '{\"url\":\"/api/curriculum-plans/3/courses\",\"body\":{\"course_id\":33,\"credits\":3,\"course_type\":\"theory\"}}', '2026-08-22 13:47:51'),
(67, 'system', 'POST', 'courses', 16, '{\"url\":\"/api/curriculum-plans/3/courses\",\"body\":{\"course_id\":34,\"credits\":3,\"course_type\":\"theory\"}}', '2026-08-22 13:48:05'),
(68, 'system', 'POST', 'courses', 17, '{\"url\":\"/api/curriculum-plans/3/courses\",\"body\":{\"course_id\":1,\"credits\":3,\"course_type\":\"both\"}}', '2026-08-22 13:48:42'),
(69, 'system', 'POST', 'courses', 18, '{\"url\":\"/api/curriculum-plans/3/courses\",\"body\":{\"course_id\":35,\"credits\":3,\"course_type\":\"theory\"}}', '2026-08-22 13:48:55'),
(70, 'system', 'POST', 'courses', 19, '{\"url\":\"/api/curriculum-plans/3/courses\",\"body\":{\"course_id\":36,\"credits\":3,\"course_type\":\"both\"}}', '2026-08-22 13:49:06'),
(71, 'system', 'POST', 'cohorts', 3, '{\"url\":\"/api/cohorts\",\"body\":{\"plan_id\":3,\"name\":\"BBE1\",\"academic_year\":2026,\"semester\":1}}', '2026-08-22 14:09:50'),
(72, 'system', 'POST', 'assignments', 13, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":3,\"course_id\":30,\"teaching_mode\":\"on_site\",\"instructor_ids\":[1],\"ta_ids\":[]}}', '2026-08-22 14:10:17'),
(73, 'system', 'POST', 'assignments', 14, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":3,\"course_id\":29,\"teaching_mode\":\"platform\",\"instructor_ids\":[],\"ta_ids\":[]}}', '2026-08-22 14:10:25'),
(74, 'system', 'POST', 'assignments', 15, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":3,\"course_id\":28,\"teaching_mode\":\"platform\",\"instructor_ids\":[],\"ta_ids\":[]}}', '2026-08-22 14:10:33'),
(75, 'system', 'POST', 'assignments', 16, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":3,\"course_id\":33,\"teaching_mode\":\"on_site\",\"instructor_ids\":[9],\"ta_ids\":[]}}', '2026-08-22 14:10:43'),
(76, 'system', 'POST', 'assignments', 17, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":3,\"course_id\":34,\"teaching_mode\":\"on_site\",\"instructor_ids\":[9],\"ta_ids\":[]}}', '2026-08-22 14:10:53'),
(77, 'system', 'POST', 'assignments', 18, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":3,\"course_id\":1,\"teaching_mode\":\"on_site\",\"instructor_ids\":[2],\"ta_ids\":[3]}}', '2026-08-22 14:11:04'),
(78, 'system', 'POST', 'assignments', 19, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":3,\"course_id\":35,\"teaching_mode\":\"on_site\",\"instructor_ids\":[4],\"ta_ids\":[]}}', '2026-08-22 14:11:14'),
(79, 'system', 'POST', 'assignments', 20, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":3,\"course_id\":36,\"teaching_mode\":\"on_site\",\"instructor_ids\":[6],\"ta_ids\":[2]}}', '2026-08-22 14:11:28'),
(80, 'system', 'POST', 'bulk', NULL, '{\"url\":\"/api/lecture-schedules/bulk\",\"body\":{\"records\":[{\"assignment_id\":16,\"day_of_week\":\"Saturday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\"},{\"assignment_id\":17,\"day_of_week\":\"Saturday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"1\"},{\"assignment_id\":14,\"day_of_week\":\"Saturday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"\"},{\"assignment_id\":15,\"day_of_week\":\"Saturday\",\"start_time\":\"14:00\",\"end_time\":\"16:00\",\"room\":\"\"},{\"assignment_id\":18,\"day_of_week\":\"Sunday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"الكبرى\"},{\"assignment_id\":13,\"day_of_week\":\"Sunday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"الكبري\"},{\"assignment_id\":19,\"day_of_week\":\"Sunday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"1\"},{\"assignment_id\":20,\"day_of_week\":\"Monday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\"}]}}', '2026-08-22 14:14:11'),
(81, 'system', 'POST', 'attendance', 24, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":16,\"date\":\"2026-08-15\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-22 14:15:10'),
(82, 'system', 'POST', 'attendance', 25, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":17,\"date\":\"2026-08-15\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-22 14:15:27'),
(83, 'system', 'POST', 'attendance', 26, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":18,\"date\":\"2026-08-16\",\"status\":\"excused\",\"notes\":\"\"}}', '2026-08-22 14:16:13'),
(84, 'system', 'POST', 'attendance', 27, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":13,\"date\":\"2026-08-16\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-22 14:16:34'),
(85, 'system', 'POST', 'attendance', 28, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":19,\"date\":\"2026-08-16\",\"status\":\"absent\",\"notes\":\"\"}}', '2026-08-22 14:16:56'),
(86, 'system', 'POST', 'attendance', 29, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":20,\"date\":\"2026-08-17\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-22 14:17:10'),
(87, 'system', 'POST', 'attendance', 30, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":16,\"date\":\"2026-08-22\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-22 14:17:36'),
(88, 'system', 'POST', 'attendance', 31, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":17,\"date\":\"2026-08-22\",\"status\":\"excused\",\"notes\":\"\"}}', '2026-08-22 14:17:49'),
(89, 'system', 'POST', 'attendance', 32, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":18,\"date\":\"2026-08-23\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-23 07:15:09'),
(90, 'system', 'POST', 'attendance', 33, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":13,\"date\":\"2026-08-23\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-23 07:15:23'),
(91, 'system', 'POST', 'attendance', 34, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":19,\"date\":\"2026-08-23\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-23 07:15:33'),
(92, 'system', 'POST', 'ta-attendance', 1, '{\"url\":\"/api/ta-attendance\",\"body\":{\"assignment_id\":18,\"date\":\"2026-08-23\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-23 07:17:17'),
(93, 'system', 'POST', 'ta-attendance', 2, '{\"url\":\"/api/ta-attendance\",\"body\":{\"assignment_id\":18,\"date\":\"2026-08-25\",\"status\":\"absent\",\"notes\":\"test\"}}', '2026-08-23 07:36:29'),
(94, 'system', 'DELETE', '2', 2, '{\"url\":\"/api/ta-attendance/2\"}', '2026-08-23 07:37:47'),
(95, 'system', 'POST', 'attendance', 35, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":17,\"date\":\"2026-08-25\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-25 09:46:10'),
(96, 'system', 'POST', 'attendance', 35, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":17,\"date\":\"2026-08-25\",\"status\":\"present\",\"notes\":\"تعويضية\"}}', '2026-08-25 09:49:14'),
(97, 'system', 'POST', 'attendance', 36, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":18,\"date\":\"2026-08-25\",\"status\":\"present\",\"notes\":\"\",\"has_midterm\":false,\"has_quiz\":true,\"has_seminar\":false,\"has_test\":false}}', '2026-08-25 11:53:01'),
(98, 'system', 'POST', 'ta-attendance', 3, '{\"url\":\"/api/ta-attendance\",\"body\":{\"assignment_id\":18,\"date\":\"2026-08-25\",\"status\":\"present\",\"notes\":\"\"}}', '2026-08-25 11:54:09'),
(99, 'system', 'POST', 'instructors', 10, '{\"url\":\"/api/instructors\",\"body\":{\"first_name\":\"X\",\"last_name\":\"Y\",\"title\":\"أ.\",\"campus_id\":2}}', '2026-09-02 00:41:38'),
(100, 'system', 'DELETE', '10', 10, '{\"url\":\"/api/instructors/10\"}', '2026-09-02 00:46:06'),
(101, 'system', 'POST', 'campuses', 5, '{\"url\":\"/api/campuses\",\"body\":{\"name_ar\":\"مجمع تجريبي\",\"name_en\":\"Test Campus\",\"code\":\"TST\",\"university_id\":1,\"is_active\":true}}', '2026-09-02 00:46:06'),
(102, 'system', 'DELETE', '5', 5, '{\"url\":\"/api/campuses/5\"}', '2026-09-02 00:46:06');

-- --------------------------------------------------------

--
-- Table structure for table `campuses`
--

CREATE TABLE `campuses` (
  `id` int(10) UNSIGNED NOT NULL,
  `name_ar` varchar(255) NOT NULL,
  `name_en` varchar(255) NOT NULL,
  `code` varchar(50) NOT NULL,
  `university_id` int(10) UNSIGNED NOT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `campuses`
--

INSERT INTO `campuses` (`id`, `name_ar`, `name_en`, `code`, `university_id`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'مجمع الخرطوم', 'Khartoum Campus', 'KRT', 1, 1, '2026-09-02 00:38:29', '2026-09-02 00:38:29'),
(2, 'مجمع بورتسودان', 'Port Sudan Campus', 'PTS', 1, 1, '2026-09-02 00:38:29', '2026-09-02 00:38:29'),
(3, 'مجمع القاهرة', 'Cairo Campus', 'CAI', 1, 1, '2026-09-02 00:38:29', '2026-09-02 00:38:29'),
(4, 'مجمع الرياض', 'Riyadh Campus', 'RUH', 1, 1, '2026-09-02 00:38:29', '2026-09-02 00:38:29');

-- --------------------------------------------------------

--
-- Table structure for table `cohorts`
--

CREATE TABLE `cohorts` (
  `id` int(10) UNSIGNED NOT NULL,
  `plan_id` int(10) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `academic_year` int(11) NOT NULL,
  `semester` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `campus_id` int(10) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cohorts`
--

INSERT INTO `cohorts` (`id`, `plan_id`, `name`, `academic_year`, `semester`, `created_at`, `updated_at`, `campus_id`) VALUES
(3, 3, 'BBE1-KRT', 2026, 1, '2026-08-22 14:09:50', '2026-08-22 14:09:50', 1),
(12, 3, 'BBE1-PTS', 2026, 1, '2026-09-02 00:58:52', '2026-09-02 00:58:52', 2),
(13, 3, 'BBE2-PTS', 2026, 1, '2026-09-02 00:58:52', '2026-09-02 00:58:52', 2);

-- --------------------------------------------------------

--
-- Table structure for table `cohort_course_schedules`
--

CREATE TABLE `cohort_course_schedules` (
  `id` int(10) UNSIGNED NOT NULL,
  `cohort_id` int(10) UNSIGNED NOT NULL,
  `course_id` int(10) UNSIGNED NOT NULL,
  `order_index` int(10) UNSIGNED NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cohort_course_schedules`
--

INSERT INTO `cohort_course_schedules` (`id`, `cohort_id`, `course_id`, `order_index`, `created_at`, `updated_at`) VALUES
(11, 3, 30, 1, '2026-08-22 14:09:50', '2026-08-22 14:09:50'),
(12, 3, 29, 2, '2026-08-22 14:09:50', '2026-08-22 14:09:50'),
(13, 3, 28, 3, '2026-08-22 14:09:50', '2026-08-22 14:09:50'),
(14, 3, 33, 4, '2026-08-22 14:09:50', '2026-08-22 14:09:50'),
(15, 3, 34, 5, '2026-08-22 14:09:50', '2026-08-22 14:09:50'),
(16, 3, 1, 6, '2026-08-22 14:09:50', '2026-08-22 14:09:50'),
(17, 3, 35, 7, '2026-08-22 14:09:50', '2026-08-22 14:09:50'),
(18, 3, 36, 8, '2026-08-22 14:09:50', '2026-08-22 14:09:50'),
(19, 12, 30, 1, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(20, 12, 29, 2, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(21, 12, 28, 3, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(22, 12, 33, 4, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(23, 12, 34, 5, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(24, 12, 1, 6, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(25, 12, 35, 7, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(26, 12, 36, 8, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(27, 13, 30, 1, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(28, 13, 29, 2, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(29, 13, 28, 3, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(30, 13, 33, 4, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(31, 13, 34, 5, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(32, 13, 1, 6, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(33, 13, 35, 7, '2026-09-02 06:07:10', '2026-09-02 06:07:10'),
(34, 13, 36, 8, '2026-09-02 06:07:10', '2026-09-02 06:07:10');

-- --------------------------------------------------------

--
-- Table structure for table `colleges`
--

CREATE TABLE `colleges` (
  `id` int(10) UNSIGNED NOT NULL,
  `name_ar` varchar(255) NOT NULL,
  `name_en` varchar(255) NOT NULL,
  `code` varchar(50) NOT NULL,
  `university_id` int(10) UNSIGNED NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `colleges`
--

INSERT INTO `colleges` (`id`, `name_ar`, `name_en`, `code`, `university_id`, `created_at`, `updated_at`) VALUES
(1, 'علوم الحاسوب وتقانة المعلومات', 'Computer Science and Information Technology', 'CSIT', 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(2, 'الهندسة', 'Engineering', 'ENG', 1, '2026-08-19 17:30:54', '2026-08-19 17:30:54'),
(3, 'الطب', 'Medicine ', 'MED', 1, '2026-08-19 17:30:54', '2026-08-19 17:30:54'),
(4, 'طب الاسنان', 'Dentistry', 'DEN', 1, '2026-08-19 17:30:54', '2026-08-19 17:30:54'),
(5, 'الصيدله', 'Pharmacy', 'PHA', 1, '2026-08-19 17:30:54', '2026-08-19 17:30:54'),
(6, 'العلوم الادارية', 'Business Administration', 'BUS', 1, '2026-08-19 17:30:54', '2026-08-19 17:30:54'),
(7, 'المختبرات الطبية', 'Medical Laboratory Sciences', 'MLS', 1, '2026-08-19 17:30:54', '2026-08-19 17:30:54'),
(8, 'علوم التمريض', 'Nursing Sciences', 'NUR', 1, '2026-08-19 17:30:54', '2026-08-19 17:30:54'),
(9, 'علم النفس والعلوم الانسانية', 'Psychology and Human Sciences', 'PSY', 1, '2026-08-19 17:30:54', '2026-08-19 17:30:54');

-- --------------------------------------------------------

--
-- Table structure for table `courses`
--

CREATE TABLE `courses` (
  `id` int(10) UNSIGNED NOT NULL,
  `name_ar` varchar(500) DEFAULT NULL,
  `name_en` varchar(500) NOT NULL,
  `code` varchar(50) NOT NULL,
  `theory_hours` int(10) UNSIGNED DEFAULT 0,
  `lab_hours` int(10) UNSIGNED DEFAULT 0,
  `has_lab` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `courses`
--

INSERT INTO `courses` (`id`, `name_ar`, `name_en`, `code`, `theory_hours`, `lab_hours`, `has_lab`, `created_at`, `updated_at`) VALUES
(1, 'مقدمة في علوم الحاسوب', 'Introduction to Computer Science', 'CS101', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(2, 'البرمجة بلغة بايثون', 'Programming in Python', 'CS102', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(3, 'البرمجة بلغة جافا', 'Programming in Java', 'CS201', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(4, 'هياكل البيانات والخوارزميات', 'Data Structures & Algorithms', 'CS202', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(5, 'قواعد البيانات', 'Database Systems', 'CS301', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(6, 'الشبكات', 'Introduction to Computer Networks', 'CS302', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(7, 'نظم تشغيل', 'Operating Systems', 'CS401', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(8, 'هندسة البرمجيات', 'Software Engineering', 'CS402', 3, 0, 0, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(9, 'الذكاء الاصطناعي', 'Artificial Intelligence', 'CS403', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(10, 'واجهات المستخدم', 'Human Computer Interaction', 'CS404', 3, 0, 0, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(11, 'الأمن السيبراني', 'Cyber Security', 'CS501', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(12, 'تعلم الآلة', 'Machine Learning', 'CS502', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(13, 'البحث العلمي', 'Research Methods', 'CS503', 3, 0, 0, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(14, 'التخرج 1', 'Senior Project 1', 'CS601', 1, 0, 0, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(15, 'التخرج 2', 'Senior Project 2', 'CS602', 1, 0, 0, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(16, 'مقدمة في نظم المعلومات', 'Introduction to Information Systems', 'IS101', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(17, 'تحليل وتصميم النظم', 'System Analysis & Design', 'IS201', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(18, 'نظم المعلومات الإدارية', 'Management Information Systems', 'IS301', 3, 0, 0, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(19, 'إدارة شبكات الحاسوب', 'Network Management', 'IS302', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(20, 'وسائط متعددة', 'Multimedia', 'IS401', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(21, 'أمن المعلومات', 'Information Security', 'IS402', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(22, 'التجارة الإلكترونية', 'E-Commerce', 'IS403', 3, 0, 0, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(23, 'مقدمة في تقنية المعلومات', 'Introduction to Information Technology', 'IT101', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(24, 'صيانة الحاسوب', 'Computer Maintenance', 'IT201', 2, 2, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(25, 'إدارة قواعد البيانات', 'Database Administration', 'IT301', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(26, 'برمجة الويب', 'Web Programming', 'IT302', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(27, 'شبكات الحاسوب المتقدمة', 'Advanced Computer Networks', 'IT401', 3, 1, 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(28, '', 'Islamic Studies I', 'HM032', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(29, '', 'Arabic Language I', 'HM022', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(30, '', 'English Language I', 'HM012', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(32, '', 'Introduction to Computing', 'CS013', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(33, '', 'Calculus I', 'MS013', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(34, '', 'Algebra & Geometry', 'MS023', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(35, '', 'General Physics', 'PH014', 4, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(36, '', 'General Chemistry', 'CH014', 4, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(37, '', 'Islamic Studies II', 'HM072', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(38, '', 'Arabic Language II', 'HM052', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(40, '', 'English Language II', 'HM042', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(41, '', 'Biophysics', 'PH024', 4, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(42, '', 'Calculus II', 'MS033', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(43, '', 'Engineering Drawing I', 'GE023', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(44, '', 'Mechanics', 'GE012', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(45, '', 'English Language III', 'HM062', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(46, '', 'Computer Programming', 'CS023', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(48, '', 'Differential Equations', 'MS043', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(49, '', 'Complex Variables', 'MS053', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(50, '', 'Anatomy & physiology I', 'BS023', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(51, '', 'Electric Circuits I', 'EE013', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(52, '', 'Engineering Drawing II', 'GE033', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(53, '', 'English Language IV', 'HM064', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(55, '', 'Material Science', 'GE042', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(56, '', 'Cells & Molecules', 'BS013', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(57, '', 'Anatomy & physiology II', 'BS033', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(58, '', 'Semiconductor Electronics & Devices', 'EE033', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(59, '', 'Electric Circuits II', 'EE023', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(60, '', 'Mathematical Methods', 'MS063', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(61, '', 'Biomedical Probability and Statistics', 'MS073', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(63, '', 'Digital Circuits I', 'EE043', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(64, '', 'Electronic Circuits I', 'EE053', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(65, '', 'Principles of mechanical engineering', 'GE053', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(66, '', 'Signals & Systems', 'EE082', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(67, '', 'Electromagnetic Fields', 'EE103', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(68, '', 'Numerical Methods', 'MS083', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(69, '', 'Digital Circuits II', 'EE063', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(71, '', 'Electronic Circuits II', 'EE073', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(72, '', 'Electrical Machines', 'EE142', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(73, '', 'Biomechanics', 'BE063', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(74, '', 'Training Zero', 'TR012', 2, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(75, '', 'Microprocessors & Assembly Language', 'EE133', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(76, '', 'Control Systems', 'EE093', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(78, '', 'Biomedical Signal Analysis', 'BE053', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(79, '', 'Power Electronics', 'EE113', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(80, '', 'Electrical Measurement & Instrumentations', 'EE153', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(81, '', 'Medical Sensors', 'BE013', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(82, '', 'Diagnostic Imaging I', 'BE023', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(83, '', 'Diagnostic imaging II', 'BE033', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(84, '', 'Interfacing Biomedical Devices', 'BE043', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(86, '', 'Biomedical Instrumntation', 'BE073', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(87, '', 'Engineering Economics', 'SS022', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(88, '', 'Introduction to Telecommunication', 'EE123', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(89, '', 'Medical Image Processing', 'BE083', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(90, '', 'Biomedical Engineering Training I', 'TR023', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(91, '', 'Physiological monitoring & Data Analysis', 'BS063', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(92, '', 'Medical Ultrasound', 'BE093', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(94, '', 'Rehabilitation Engineering', 'BE153', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(95, '', 'Optoelectronics & laser in medicine', 'BE103', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(96, '', 'Neural network & artificial intelligence', 'BE113', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(97, '', 'Industrial Management', 'SS012', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(98, '', 'Biomedical Engineering Training II', 'TR033', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(99, '', 'Artificial Organs & Tissue Engineering', 'BE123', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(101, '', 'Hospital Engineering', 'BE133', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(102, '', 'Quality Control & Safety', 'SS032', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(103, '', 'Radiotherapy', 'BE143', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(104, '', 'Selected Topic in biomedical engineering', 'BE163', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(105, '', 'Final Year Project II', 'BE176', 6, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `curriculum_plans`
--

CREATE TABLE `curriculum_plans` (
  `id` int(10) UNSIGNED NOT NULL,
  `department_id` int(10) UNSIGNED NOT NULL,
  `level_id` int(10) UNSIGNED NOT NULL,
  `version_year` int(11) NOT NULL,
  `semester` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `curriculum_plans`
--

INSERT INTO `curriculum_plans` (`id`, `department_id`, `level_id`, `version_year`, `semester`, `created_at`, `updated_at`) VALUES
(3, 9, 1, 2026, 1, '2026-08-22 13:46:25', '2026-08-22 13:46:25');

-- --------------------------------------------------------

--
-- Table structure for table `departments`
--

CREATE TABLE `departments` (
  `id` int(10) UNSIGNED NOT NULL,
  `name_ar` varchar(255) NOT NULL,
  `name_en` varchar(255) NOT NULL,
  `code` varchar(50) NOT NULL,
  `college_id` int(10) UNSIGNED NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `departments`
--

INSERT INTO `departments` (`id`, `name_ar`, `name_en`, `code`, `college_id`, `created_at`, `updated_at`) VALUES
(1, 'علوم حاسوب', 'Computer Science', 'CS', 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(2, 'نظم معلومات', 'Information Systems', 'IS', 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(3, 'دبلوم تقنية معلومات', 'Information Technology Diploma', 'IT', 1, '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(9, 'بكالريوس الهندسة الطبية الحيوية', 'Bcs. Biomedical Engineering', 'BBE', 2, '2026-08-19 17:34:53', '2026-08-19 17:34:53');

-- --------------------------------------------------------

--
-- Table structure for table `instructors`
--

CREATE TABLE `instructors` (
  `id` int(10) UNSIGNED NOT NULL,
  `first_name` varchar(255) NOT NULL,
  `last_name` varchar(255) NOT NULL,
  `title` enum('د.','أ.','م.','') DEFAULT '',
  `email` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `campus_id` int(10) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `instructors`
--

INSERT INTO `instructors` (`id`, `first_name`, `last_name`, `title`, `email`, `created_at`, `updated_at`, `campus_id`) VALUES
(1, 'ريمون', 'شوقي', 'د.', 'raymond@albayan.edu', '2026-08-19 17:16:14', '2026-08-19 17:16:14', 1),
(2, 'زهير', 'اباظة', 'أ.', 'zuhair@albayan.edu', '2026-08-19 17:16:14', '2026-08-19 17:16:14', 1),
(3, 'محمد', 'حامد', 'أ.', 'mohamed@albayan.edu', '2026-08-19 17:16:14', '2026-08-19 17:16:14', 1),
(4, 'سارة', 'ال GOODMAN', 'د.', 'sara@albayan.edu', '2026-08-19 17:16:14', '2026-08-19 17:16:14', 1),
(5, 'أحمد', 'الرشيدي', 'أ.', 'ahmed@albayan.edu', '2026-08-19 17:16:14', '2026-08-19 17:16:14', 1),
(6, 'فاطمة', 'العليمي', 'د.', 'fatima@albayan.edu', '2026-08-19 17:16:14', '2026-08-19 17:16:14', 1),
(7, 'خالد', 'المطيري', 'أ.', 'khaled@albayan.edu', '2026-08-19 17:16:14', '2026-08-19 17:16:14', 1),
(8, 'نورة', 'العتيبي', 'د.', 'noura@albayan.edu', '2026-08-19 17:16:14', '2026-08-19 17:16:14', 1),
(9, 'احمد', 'محمد نجيب', 'د.', 'Ahmed@gmail.com', '2026-08-21 18:04:47', '2026-08-21 18:04:47', 1);

-- --------------------------------------------------------

--
-- Table structure for table `instructor_attendance`
--

CREATE TABLE `instructor_attendance` (
  `id` int(10) UNSIGNED NOT NULL,
  `assignment_id` int(10) UNSIGNED NOT NULL,
  `date` date NOT NULL,
  `status` enum('present','absent','late','excused') DEFAULT 'present',
  `lectures_delivered` int(10) UNSIGNED DEFAULT 0,
  `notes` text DEFAULT NULL,
  `recorded_by` int(10) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `has_midterm` tinyint(1) DEFAULT 0,
  `has_quiz` tinyint(1) DEFAULT 0,
  `has_seminar` tinyint(1) DEFAULT 0,
  `has_test` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `instructor_attendance`
--

INSERT INTO `instructor_attendance` (`id`, `assignment_id`, `date`, `status`, `lectures_delivered`, `notes`, `recorded_by`, `created_at`, `updated_at`, `has_midterm`, `has_quiz`, `has_seminar`, `has_test`) VALUES
(24, 16, '2026-08-15', 'present', 0, '', 1, '2026-08-22 14:15:10', '2026-08-22 14:15:10', 0, 0, 0, 0),
(25, 17, '2026-08-15', 'present', 0, '', 1, '2026-08-22 14:15:27', '2026-08-22 14:15:27', 0, 0, 0, 0),
(26, 18, '2026-08-16', 'excused', 0, '', 1, '2026-08-22 14:16:13', '2026-08-22 14:16:13', 0, 0, 0, 0),
(27, 13, '2026-08-16', 'present', 0, '', 1, '2026-08-22 14:16:34', '2026-08-22 14:16:34', 0, 0, 0, 0),
(28, 19, '2026-08-16', 'absent', 0, '', 1, '2026-08-22 14:16:56', '2026-08-22 14:16:56', 0, 0, 0, 0),
(29, 20, '2026-08-17', 'present', 0, '', 1, '2026-08-22 14:17:10', '2026-08-22 14:17:10', 0, 0, 0, 0),
(30, 16, '2026-08-22', 'present', 0, '', 1, '2026-08-22 14:17:36', '2026-08-22 14:17:36', 0, 0, 0, 0),
(31, 17, '2026-08-22', 'excused', 0, '', 1, '2026-08-22 14:17:49', '2026-08-22 14:17:49', 0, 0, 0, 0),
(32, 18, '2026-08-23', 'present', 0, '', 1, '2026-08-23 07:15:09', '2026-08-23 07:15:09', 0, 0, 0, 0),
(33, 13, '2026-08-23', 'present', 0, '', 1, '2026-08-23 07:15:23', '2026-08-23 07:15:23', 0, 0, 0, 0),
(34, 19, '2026-08-23', 'present', 0, '', 1, '2026-08-23 07:15:33', '2026-08-23 07:15:33', 0, 0, 0, 0),
(35, 17, '2026-08-25', 'present', 0, 'تعويضية', 1, '2026-08-25 09:46:10', '2026-08-25 09:46:10', 0, 0, 0, 0),
(36, 18, '2026-08-25', 'present', 0, '', 1, '2026-08-25 11:53:01', '2026-08-25 11:53:01', 0, 1, 0, 0);

-- --------------------------------------------------------

--
-- Table structure for table `knex_migrations`
--

CREATE TABLE `knex_migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `batch` int(11) DEFAULT NULL,
  `migration_time` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `knex_migrations`
--

INSERT INTO `knex_migrations` (`id`, `name`, `batch`, `migration_time`) VALUES
(1, '001_universities.js', 1, '2026-08-19 12:27:41'),
(2, '002_colleges.js', 1, '2026-08-19 12:27:41'),
(3, '003_departments.js', 1, '2026-08-19 12:27:42'),
(4, '004_levels.js', 1, '2026-08-19 12:27:42'),
(5, '005_courses.js', 1, '2026-08-19 12:27:42'),
(6, '006_curriculum_plans.js', 1, '2026-08-19 12:27:42'),
(7, '007_plan_courses.js', 1, '2026-08-19 12:27:42'),
(8, '008_cohorts.js', 1, '2026-08-19 12:27:42'),
(9, '009_cohort_course_schedules.js', 1, '2026-08-19 12:27:42'),
(10, '010_instructors.js', 1, '2026-08-19 12:27:42'),
(11, '011_teaching_assistants.js', 1, '2026-08-19 12:27:42'),
(12, '012_teaching_assignments.js', 1, '2026-08-19 12:27:43'),
(13, '013_assignment_instructors.js', 1, '2026-08-19 12:27:43'),
(14, '014_assignment_tas.js', 1, '2026-08-19 12:27:43'),
(15, '015_weekly_report_periods.js', 1, '2026-08-19 12:27:43'),
(16, '016_weekly_entries.js', 1, '2026-08-19 12:27:43'),
(17, '017_lecture_schedules.js', 1, '2026-08-19 12:27:43'),
(18, '018_audit_logs.js', 1, '2026-08-19 12:27:43'),
(19, '019_users.js', 2, '2026-08-19 13:11:10'),
(20, '020_add_date_to_weekly_entries.js', 3, '2026-08-19 19:52:43'),
(21, '021_instructor_attendance.js', 4, '2026-08-20 07:22:59'),
(22, '022_academic_calendar.js', 5, '2026-08-21 11:19:29'),
(23, '023_ta_attendance.js', 6, '2026-08-22 14:45:55'),
(24, '024_add_activities_to_instructor_attendance.js', 7, '2026-08-25 11:39:42'),
(25, '025_campuses.js', 8, '2026-09-02 00:38:15'),
(26, '026_campus_columns.js', 8, '2026-09-02 00:38:15');

-- --------------------------------------------------------

--
-- Table structure for table `knex_migrations_lock`
--

CREATE TABLE `knex_migrations_lock` (
  `index` int(10) UNSIGNED NOT NULL,
  `is_locked` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `knex_migrations_lock`
--

INSERT INTO `knex_migrations_lock` (`index`, `is_locked`) VALUES
(1, 0);

-- --------------------------------------------------------

--
-- Table structure for table `lecture_schedules`
--

CREATE TABLE `lecture_schedules` (
  `id` int(10) UNSIGNED NOT NULL,
  `assignment_id` int(10) UNSIGNED NOT NULL,
  `day_of_week` enum('Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday') NOT NULL,
  `start_time` time NOT NULL,
  `end_time` time NOT NULL,
  `room` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `lecture_schedules`
--

INSERT INTO `lecture_schedules` (`id`, `assignment_id`, `day_of_week`, `start_time`, `end_time`, `room`, `created_at`, `updated_at`) VALUES
(9, 16, 'Saturday', '08:00:00', '10:00:00', '1', '2026-08-22 14:14:11', '2026-08-22 14:14:11'),
(10, 17, 'Saturday', '10:00:00', '12:00:00', '1', '2026-08-22 14:14:11', '2026-08-22 14:14:11'),
(11, 14, 'Saturday', '12:00:00', '14:00:00', '', '2026-08-22 14:14:11', '2026-08-22 14:14:11'),
(12, 15, 'Saturday', '14:00:00', '16:00:00', '', '2026-08-22 14:14:11', '2026-08-22 14:14:11'),
(13, 18, 'Sunday', '08:00:00', '10:00:00', 'الكبرى', '2026-08-22 14:14:11', '2026-08-22 14:14:11'),
(14, 13, 'Sunday', '10:00:00', '12:00:00', 'الكبري', '2026-08-22 14:14:11', '2026-08-22 14:14:11'),
(15, 19, 'Sunday', '12:00:00', '14:00:00', '1', '2026-08-22 14:14:11', '2026-08-22 14:14:11'),
(16, 20, 'Monday', '08:00:00', '10:00:00', '1', '2026-08-22 14:14:11', '2026-08-22 14:14:11');

-- --------------------------------------------------------

--
-- Table structure for table `levels`
--

CREATE TABLE `levels` (
  `id` int(10) UNSIGNED NOT NULL,
  `level_number` int(11) NOT NULL,
  `code` varchar(20) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `levels`
--

INSERT INTO `levels` (`id`, `level_number`, `code`, `created_at`, `updated_at`) VALUES
(1, 1, '1', '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(2, 2, '2', '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(3, 3, '3', '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(4, 4, '4', '2026-08-19 17:16:14', '2026-08-19 17:16:14'),
(5, 5, '5', '2026-08-19 17:16:14', '2026-08-19 17:16:14');

-- --------------------------------------------------------

--
-- Table structure for table `official_holidays`
--

CREATE TABLE `official_holidays` (
  `id` int(10) UNSIGNED NOT NULL,
  `academic_year_id` int(10) UNSIGNED NOT NULL,
  `name_ar` varchar(150) NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `plan_courses`
--

CREATE TABLE `plan_courses` (
  `id` int(10) UNSIGNED NOT NULL,
  `plan_id` int(10) UNSIGNED NOT NULL,
  `course_id` int(10) UNSIGNED NOT NULL,
  `credits` int(10) UNSIGNED NOT NULL,
  `course_type` enum('theory','lab','both') DEFAULT 'theory',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `plan_courses`
--

INSERT INTO `plan_courses` (`id`, `plan_id`, `course_id`, `credits`, `course_type`, `created_at`, `updated_at`) VALUES
(12, 3, 30, 2, 'theory', '2026-08-22 13:46:57', '2026-08-22 13:46:57'),
(13, 3, 29, 2, 'theory', '2026-08-22 13:47:12', '2026-08-22 13:47:12'),
(14, 3, 28, 2, 'theory', '2026-08-22 13:47:27', '2026-08-22 13:47:27'),
(15, 3, 33, 3, 'theory', '2026-08-22 13:47:51', '2026-08-22 13:47:51'),
(16, 3, 34, 3, 'theory', '2026-08-22 13:48:05', '2026-08-22 13:48:05'),
(17, 3, 1, 3, 'both', '2026-08-22 13:48:42', '2026-08-22 13:48:42'),
(18, 3, 35, 3, 'theory', '2026-08-22 13:48:55', '2026-08-22 13:48:55'),
(19, 3, 36, 3, 'both', '2026-08-22 13:49:06', '2026-08-22 13:49:06');

-- --------------------------------------------------------

--
-- Table structure for table `ta_attendance`
--

CREATE TABLE `ta_attendance` (
  `id` int(10) UNSIGNED NOT NULL,
  `assignment_id` int(10) UNSIGNED NOT NULL,
  `date` date NOT NULL,
  `status` enum('present','absent','late','excused') DEFAULT 'present',
  `notes` text DEFAULT NULL,
  `recorded_by` int(10) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `ta_attendance`
--

INSERT INTO `ta_attendance` (`id`, `assignment_id`, `date`, `status`, `notes`, `recorded_by`, `created_at`, `updated_at`) VALUES
(1, 18, '2026-08-23', 'present', '', 1, '2026-08-23 07:17:17', '2026-08-23 07:17:17'),
(3, 18, '2026-08-25', 'present', '', 1, '2026-08-25 11:54:09', '2026-08-25 11:54:09');

-- --------------------------------------------------------

--
-- Table structure for table `teaching_assignments`
--

CREATE TABLE `teaching_assignments` (
  `id` int(10) UNSIGNED NOT NULL,
  `cohort_id` int(10) UNSIGNED NOT NULL,
  `course_id` int(10) UNSIGNED NOT NULL,
  `teaching_mode` enum('on_site','online','platform') DEFAULT 'on_site',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `teaching_assignments`
--

INSERT INTO `teaching_assignments` (`id`, `cohort_id`, `course_id`, `teaching_mode`, `created_at`, `updated_at`) VALUES
(13, 3, 30, 'on_site', '2026-08-22 14:10:17', '2026-08-22 14:10:17'),
(14, 3, 29, 'platform', '2026-08-22 14:10:25', '2026-08-22 14:10:25'),
(15, 3, 28, 'platform', '2026-08-22 14:10:33', '2026-08-22 14:10:33'),
(16, 3, 33, 'on_site', '2026-08-22 14:10:43', '2026-08-22 14:10:43'),
(17, 3, 34, 'on_site', '2026-08-22 14:10:53', '2026-08-22 14:10:53'),
(18, 3, 1, 'on_site', '2026-08-22 14:11:04', '2026-08-22 14:11:04'),
(19, 3, 35, 'on_site', '2026-08-22 14:11:14', '2026-08-22 14:11:14'),
(20, 3, 36, 'on_site', '2026-08-22 14:11:28', '2026-08-22 14:11:28');

-- --------------------------------------------------------

--
-- Table structure for table `teaching_assistants`
--

CREATE TABLE `teaching_assistants` (
  `id` int(10) UNSIGNED NOT NULL,
  `first_name` varchar(255) NOT NULL,
  `last_name` varchar(255) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `campus_id` int(10) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `teaching_assistants`
--

INSERT INTO `teaching_assistants` (`id`, `first_name`, `last_name`, `email`, `created_at`, `updated_at`, `campus_id`) VALUES
(1, 'محمد', 'حامد', 'ta.mohamed@albayan.edu', '2026-08-19 17:16:14', '2026-08-19 17:16:14', 1),
(2, 'عمر', 'ال宿舎', 'ta.omar@albayan.edu', '2026-08-19 17:16:14', '2026-08-19 17:16:14', 1),
(3, 'ليلى', 'الحسني', 'ta.layla@albayan.edu', '2026-08-19 17:16:14', '2026-08-19 17:16:14', 1);

-- --------------------------------------------------------

--
-- Table structure for table `universities`
--

CREATE TABLE `universities` (
  `id` int(10) UNSIGNED NOT NULL,
  `name_ar` varchar(255) NOT NULL,
  `name_en` varchar(255) NOT NULL,
  `logo_path` varchar(500) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `universities`
--

INSERT INTO `universities` (`id`, `name_ar`, `name_en`, `logo_path`, `created_at`, `updated_at`) VALUES
(1, 'جامعة البيان', 'Al-Bayan University', '/img/university-logo.png', '2026-08-19 17:16:14', '2026-08-19 17:16:14');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(10) UNSIGNED NOT NULL,
  `username` varchar(100) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `role` enum('admin','coordinator','viewer') NOT NULL DEFAULT 'viewer',
  `department_code` varchar(50) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `last_login` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `campus_id` int(10) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password_hash`, `full_name`, `role`, `department_code`, `is_active`, `last_login`, `created_at`, `updated_at`, `campus_id`) VALUES
(1, 'admin', '$2b$10$I79cV7bd8wsIh9LPkTvgyOrPrONkdBwXGcMEVETfT4FgoYNSflgOe', 'مسؤول النظام', 'admin', NULL, 1, '2026-09-02 06:46:39', '2026-08-19 17:16:15', '2026-08-19 17:16:15', NULL),
(2, 'cs_coord', '$2b$10$I79cV7bd8wsIh9LPkTvgyOrPrONkdBwXGcMEVETfT4FgoYNSflgOe', 'منسّق حاسوب', 'coordinator', 'CSIT', 1, '2026-09-02 06:39:14', '2026-08-19 17:16:15', '2026-08-19 17:16:15', 1),
(3, 'is_coord', '$2b$10$I79cV7bd8wsIh9LPkTvgyOrPrONkdBwXGcMEVETfT4FgoYNSflgOe', 'منسّق قسم نظم المعلومات', 'coordinator', 'IS', 0, '2026-09-02 06:44:31', '2026-08-19 17:16:15', '2026-08-19 17:16:15', 1),
(4, 'viewer', '$2b$10$7BjQn3f.GUr8bw0Q90w9leJIFjHnDZ5T3UpORQVTmizGFQ2WU6goi', 'د.عصام محمد', 'viewer', NULL, 1, '2026-09-02 06:33:44', '2026-08-19 17:16:15', '2026-08-19 17:16:15', NULL),
(5, 'bbe_coord', '$2b$10$bFaScRdPIekompQHZ/WVSOwqN3xGy6L6JNJ5oaqGY4jwHpuIQ.VWS', 'منسق قسم بكالريوس طبية', 'coordinator', 'BBE', 0, '2026-09-02 06:43:44', '2026-08-22 16:27:29', '2026-08-22 16:27:29', NULL),
(6, 'cs_pts', '$2b$10$I79cV7bd8wsIh9LPkTvgyOrPrONkdBwXGcMEVETfT4FgoYNSflgOe', 'منسّق الحاسوب - بورتسودان', 'coordinator', 'CS', 1, '2026-09-02 06:44:16', '2026-09-02 00:57:34', '2026-09-02 00:57:34', 2),
(7, 'it_coord', '$2b$10$qQ1A1mx1msoFu0mdp4w5Megaxwgqp0AXXAaHnv8x5//P2FBQbG8ym', 'منسق قسم تقنية المعلومات', 'coordinator', 'IT', 0, '2026-09-02 06:40:23', '2026-09-02 06:36:58', '2026-09-02 06:36:58', 1),
(8, 'ee_coord', '$2b$10$y1WEKb99SQ9A5VyRkE5t7uINdndgrTf7.rgcAGC.ms8RhlYNlSd5G', 'منسق الهندسة', 'coordinator', 'EE', 1, '2026-09-02 06:45:06', '2026-09-02 06:41:28', '2026-09-02 06:41:28', 1),
(9, 'ba_coord', '$2b$10$6/qZc5ZoXoCR1J2t2.qKMO52B537AgZ5.A1KRDeTfnzTJLp841SXW', 'منسق إدارة', 'coordinator', 'BA', 1, '2026-09-02 06:42:22', '2026-09-02 06:42:22', '2026-09-02 06:42:22', 1),
(10, 'hu_coord', '$2b$10$0WY.63zjRtitai/T3ajQcuHKUeD9vkpXJT45OivpkWl6Co1Vp69/a', 'منسق الانسانية', 'coordinator', 'HU', 1, '2026-09-02 06:43:30', '2026-09-02 06:43:30', '2026-09-02 06:43:30', 1);

-- --------------------------------------------------------

--
-- Table structure for table `weekly_entries`
--

CREATE TABLE `weekly_entries` (
  `id` int(10) UNSIGNED NOT NULL,
  `assignment_id` int(10) UNSIGNED NOT NULL,
  `period_id` int(10) UNSIGNED NOT NULL,
  `lectures_count` int(10) UNSIGNED DEFAULT 0,
  `labs_count` int(10) UNSIGNED DEFAULT 0,
  `midterm` tinyint(1) DEFAULT 0,
  `sim` tinyint(1) DEFAULT 0,
  `test` tinyint(1) DEFAULT 0,
  `quiz` tinyint(1) DEFAULT 0,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `date` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `weekly_report_periods`
--

CREATE TABLE `weekly_report_periods` (
  `id` int(10) UNSIGNED NOT NULL,
  `week_number` int(11) NOT NULL,
  `date_from` date NOT NULL,
  `date_to` date NOT NULL,
  `academic_year` int(11) NOT NULL,
  `semester` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `weekly_report_periods`
--

INSERT INTO `weekly_report_periods` (`id`, `week_number`, `date_from`, `date_to`, `academic_year`, `semester`, `created_at`, `updated_at`) VALUES
(1, 1, '2026-01-11', '2026-01-17', 2026, 1, '2026-08-21 20:34:43', '2026-08-21 20:34:43'),
(2, 2, '2026-01-18', '2026-01-24', 2026, 1, '2026-08-21 20:34:43', '2026-08-21 20:34:43'),
(3, 3, '2026-01-25', '2026-01-31', 2026, 1, '2026-08-21 20:34:43', '2026-08-21 20:34:43'),
(4, 1, '2025-03-01', '2025-03-07', 2025, 2, '2026-08-21 20:34:43', '2026-08-21 20:34:43');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `academic_terms`
--
ALTER TABLE `academic_terms`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `academic_terms_academic_year_id_term_order_unique` (`academic_year_id`,`term_order`);

--
-- Indexes for table `academic_years`
--
ALTER TABLE `academic_years`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `assignment_instructors`
--
ALTER TABLE `assignment_instructors`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `assignment_instructors_assignment_id_instructor_id_unique` (`assignment_id`,`instructor_id`),
  ADD KEY `assignment_instructors_instructor_id_foreign` (`instructor_id`);

--
-- Indexes for table `assignment_tas`
--
ALTER TABLE `assignment_tas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `assignment_tas_assignment_id_ta_id_unique` (`assignment_id`,`ta_id`),
  ADD KEY `assignment_tas_ta_id_foreign` (`ta_id`);

--
-- Indexes for table `audit_logs`
--
ALTER TABLE `audit_logs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `campuses`
--
ALTER TABLE `campuses`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `campuses_code_unique` (`code`),
  ADD KEY `campuses_university_id_foreign` (`university_id`);

--
-- Indexes for table `cohorts`
--
ALTER TABLE `cohorts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `cohorts_plan_id_foreign` (`plan_id`),
  ADD KEY `cohorts_campus_id_foreign` (`campus_id`);

--
-- Indexes for table `cohort_course_schedules`
--
ALTER TABLE `cohort_course_schedules`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `cohort_course_schedules_cohort_id_course_id_unique` (`cohort_id`,`course_id`),
  ADD KEY `cohort_course_schedules_course_id_foreign` (`course_id`);

--
-- Indexes for table `colleges`
--
ALTER TABLE `colleges`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `colleges_code_unique` (`code`),
  ADD KEY `colleges_university_id_foreign` (`university_id`);

--
-- Indexes for table `courses`
--
ALTER TABLE `courses`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `courses_code_unique` (`code`);

--
-- Indexes for table `curriculum_plans`
--
ALTER TABLE `curriculum_plans`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uniq_plan_dept_level` (`department_id`,`level_id`,`version_year`,`semester`),
  ADD KEY `curriculum_plans_level_id_foreign` (`level_id`);

--
-- Indexes for table `departments`
--
ALTER TABLE `departments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `departments_code_unique` (`code`),
  ADD KEY `departments_college_id_foreign` (`college_id`);

--
-- Indexes for table `instructors`
--
ALTER TABLE `instructors`
  ADD PRIMARY KEY (`id`),
  ADD KEY `instructors_campus_id_foreign` (`campus_id`);

--
-- Indexes for table `instructor_attendance`
--
ALTER TABLE `instructor_attendance`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `instructor_attendance_assignment_id_date_unique` (`assignment_id`,`date`),
  ADD KEY `instructor_attendance_recorded_by_foreign` (`recorded_by`);

--
-- Indexes for table `knex_migrations`
--
ALTER TABLE `knex_migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `knex_migrations_lock`
--
ALTER TABLE `knex_migrations_lock`
  ADD PRIMARY KEY (`index`);

--
-- Indexes for table `lecture_schedules`
--
ALTER TABLE `lecture_schedules`
  ADD PRIMARY KEY (`id`),
  ADD KEY `lecture_schedules_assignment_id_foreign` (`assignment_id`);

--
-- Indexes for table `levels`
--
ALTER TABLE `levels`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `official_holidays`
--
ALTER TABLE `official_holidays`
  ADD PRIMARY KEY (`id`),
  ADD KEY `official_holidays_academic_year_id_foreign` (`academic_year_id`);

--
-- Indexes for table `plan_courses`
--
ALTER TABLE `plan_courses`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `plan_courses_plan_id_course_id_unique` (`plan_id`,`course_id`),
  ADD KEY `plan_courses_course_id_foreign` (`course_id`);

--
-- Indexes for table `ta_attendance`
--
ALTER TABLE `ta_attendance`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ta_attendance_assignment_id_date_unique` (`assignment_id`,`date`),
  ADD KEY `ta_attendance_recorded_by_foreign` (`recorded_by`);

--
-- Indexes for table `teaching_assignments`
--
ALTER TABLE `teaching_assignments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `teaching_assignments_cohort_id_course_id_unique` (`cohort_id`,`course_id`),
  ADD KEY `teaching_assignments_course_id_foreign` (`course_id`);

--
-- Indexes for table `teaching_assistants`
--
ALTER TABLE `teaching_assistants`
  ADD PRIMARY KEY (`id`),
  ADD KEY `teaching_assistants_campus_id_foreign` (`campus_id`);

--
-- Indexes for table `universities`
--
ALTER TABLE `universities`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_username_unique` (`username`),
  ADD KEY `users_campus_id_foreign` (`campus_id`);

--
-- Indexes for table `weekly_entries`
--
ALTER TABLE `weekly_entries`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `weekly_entries_assignment_id_period_id_unique` (`assignment_id`,`period_id`),
  ADD KEY `weekly_entries_period_id_foreign` (`period_id`);

--
-- Indexes for table `weekly_report_periods`
--
ALTER TABLE `weekly_report_periods`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `weekly_report_periods_week_number_academic_year_semester_unique` (`week_number`,`academic_year`,`semester`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `academic_terms`
--
ALTER TABLE `academic_terms`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `academic_years`
--
ALTER TABLE `academic_years`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `assignment_instructors`
--
ALTER TABLE `assignment_instructors`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `assignment_tas`
--
ALTER TABLE `assignment_tas`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `audit_logs`
--
ALTER TABLE `audit_logs`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=103;

--
-- AUTO_INCREMENT for table `campuses`
--
ALTER TABLE `campuses`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `cohorts`
--
ALTER TABLE `cohorts`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `cohort_course_schedules`
--
ALTER TABLE `cohort_course_schedules`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- AUTO_INCREMENT for table `colleges`
--
ALTER TABLE `colleges`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `courses`
--
ALTER TABLE `courses`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=106;

--
-- AUTO_INCREMENT for table `curriculum_plans`
--
ALTER TABLE `curriculum_plans`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `departments`
--
ALTER TABLE `departments`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `instructors`
--
ALTER TABLE `instructors`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `instructor_attendance`
--
ALTER TABLE `instructor_attendance`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=37;

--
-- AUTO_INCREMENT for table `knex_migrations`
--
ALTER TABLE `knex_migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT for table `knex_migrations_lock`
--
ALTER TABLE `knex_migrations_lock`
  MODIFY `index` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `lecture_schedules`
--
ALTER TABLE `lecture_schedules`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `levels`
--
ALTER TABLE `levels`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `official_holidays`
--
ALTER TABLE `official_holidays`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `plan_courses`
--
ALTER TABLE `plan_courses`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `ta_attendance`
--
ALTER TABLE `ta_attendance`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `teaching_assignments`
--
ALTER TABLE `teaching_assignments`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `teaching_assistants`
--
ALTER TABLE `teaching_assistants`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `universities`
--
ALTER TABLE `universities`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `weekly_entries`
--
ALTER TABLE `weekly_entries`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `weekly_report_periods`
--
ALTER TABLE `weekly_report_periods`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `academic_terms`
--
ALTER TABLE `academic_terms`
  ADD CONSTRAINT `academic_terms_academic_year_id_foreign` FOREIGN KEY (`academic_year_id`) REFERENCES `academic_years` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `assignment_instructors`
--
ALTER TABLE `assignment_instructors`
  ADD CONSTRAINT `assignment_instructors_assignment_id_foreign` FOREIGN KEY (`assignment_id`) REFERENCES `teaching_assignments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `assignment_instructors_instructor_id_foreign` FOREIGN KEY (`instructor_id`) REFERENCES `instructors` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `assignment_tas`
--
ALTER TABLE `assignment_tas`
  ADD CONSTRAINT `assignment_tas_assignment_id_foreign` FOREIGN KEY (`assignment_id`) REFERENCES `teaching_assignments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `assignment_tas_ta_id_foreign` FOREIGN KEY (`ta_id`) REFERENCES `teaching_assistants` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `campuses`
--
ALTER TABLE `campuses`
  ADD CONSTRAINT `campuses_university_id_foreign` FOREIGN KEY (`university_id`) REFERENCES `universities` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `cohorts`
--
ALTER TABLE `cohorts`
  ADD CONSTRAINT `cohorts_campus_id_foreign` FOREIGN KEY (`campus_id`) REFERENCES `campuses` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `cohorts_plan_id_foreign` FOREIGN KEY (`plan_id`) REFERENCES `curriculum_plans` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `cohort_course_schedules`
--
ALTER TABLE `cohort_course_schedules`
  ADD CONSTRAINT `cohort_course_schedules_cohort_id_foreign` FOREIGN KEY (`cohort_id`) REFERENCES `cohorts` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `cohort_course_schedules_course_id_foreign` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `colleges`
--
ALTER TABLE `colleges`
  ADD CONSTRAINT `colleges_university_id_foreign` FOREIGN KEY (`university_id`) REFERENCES `universities` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `curriculum_plans`
--
ALTER TABLE `curriculum_plans`
  ADD CONSTRAINT `curriculum_plans_department_id_foreign` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `curriculum_plans_level_id_foreign` FOREIGN KEY (`level_id`) REFERENCES `levels` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `departments`
--
ALTER TABLE `departments`
  ADD CONSTRAINT `departments_college_id_foreign` FOREIGN KEY (`college_id`) REFERENCES `colleges` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `instructors`
--
ALTER TABLE `instructors`
  ADD CONSTRAINT `instructors_campus_id_foreign` FOREIGN KEY (`campus_id`) REFERENCES `campuses` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `instructor_attendance`
--
ALTER TABLE `instructor_attendance`
  ADD CONSTRAINT `instructor_attendance_assignment_id_foreign` FOREIGN KEY (`assignment_id`) REFERENCES `teaching_assignments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `instructor_attendance_recorded_by_foreign` FOREIGN KEY (`recorded_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `lecture_schedules`
--
ALTER TABLE `lecture_schedules`
  ADD CONSTRAINT `lecture_schedules_assignment_id_foreign` FOREIGN KEY (`assignment_id`) REFERENCES `teaching_assignments` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `official_holidays`
--
ALTER TABLE `official_holidays`
  ADD CONSTRAINT `official_holidays_academic_year_id_foreign` FOREIGN KEY (`academic_year_id`) REFERENCES `academic_years` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `plan_courses`
--
ALTER TABLE `plan_courses`
  ADD CONSTRAINT `plan_courses_course_id_foreign` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `plan_courses_plan_id_foreign` FOREIGN KEY (`plan_id`) REFERENCES `curriculum_plans` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `ta_attendance`
--
ALTER TABLE `ta_attendance`
  ADD CONSTRAINT `ta_attendance_assignment_id_foreign` FOREIGN KEY (`assignment_id`) REFERENCES `teaching_assignments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `ta_attendance_recorded_by_foreign` FOREIGN KEY (`recorded_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `teaching_assignments`
--
ALTER TABLE `teaching_assignments`
  ADD CONSTRAINT `teaching_assignments_cohort_id_foreign` FOREIGN KEY (`cohort_id`) REFERENCES `cohorts` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `teaching_assignments_course_id_foreign` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `teaching_assistants`
--
ALTER TABLE `teaching_assistants`
  ADD CONSTRAINT `teaching_assistants_campus_id_foreign` FOREIGN KEY (`campus_id`) REFERENCES `campuses` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_campus_id_foreign` FOREIGN KEY (`campus_id`) REFERENCES `campuses` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `weekly_entries`
--
ALTER TABLE `weekly_entries`
  ADD CONSTRAINT `weekly_entries_assignment_id_foreign` FOREIGN KEY (`assignment_id`) REFERENCES `teaching_assignments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `weekly_entries_period_id_foreign` FOREIGN KEY (`period_id`) REFERENCES `weekly_report_periods` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
