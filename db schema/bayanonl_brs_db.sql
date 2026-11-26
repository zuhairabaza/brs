-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 03, 2026 at 04:11 PM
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
-- Database: `brs_db`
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
(14, 21, 1),
(15, 22, 4),
(16, 23, 2),
(17, 25, 2),
(18, 26, 1),
(19, 27, 3),
(20, 28, 2),
(21, 30, 6),
(22, 31, 1),
(23, 32, 7),
(24, 35, 5),
(25, 36, 8),
(26, 37, 4),
(27, 38, 1),
(28, 39, 1),
(29, 40, 4),
(30, 41, 2),
(31, 43, 3),
(32, 44, 5),
(33, 45, 6),
(34, 46, 2),
(35, 47, 2),
(36, 47, 3),
(37, 48, 8),
(38, 49, 5),
(39, 51, 1),
(40, 52, 2),
(41, 53, 4),
(42, 54, 6),
(43, 55, 5),
(44, 56, 8),
(45, 57, 5),
(46, 58, 1),
(47, 59, 4),
(48, 61, 7),
(49, 62, 3),
(50, 63, 6),
(51, 64, 2),
(52, 65, 2),
(53, 66, 5),
(54, 67, 8),
(55, 68, 1),
(56, 69, 2),
(57, 72, 5),
(58, 73, 4),
(59, 74, 4),
(60, 75, 8),
(61, 76, 6),
(62, 77, 10),
(63, 80, 13),
(64, 81, 12),
(65, 82, 12),
(66, 83, 9),
(68, 84, 10);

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
(6, 26, 1),
(7, 27, 1),
(8, 69, 2),
(9, 75, 3),
(10, 76, 3),
(11, 77, 4),
(12, 83, 5),
(13, 84, 4);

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
(102, 'system', 'DELETE', '5', 5, '{\"url\":\"/api/campuses/5\"}', '2026-09-02 00:46:06'),
(103, 'system', 'POST', 'attendance', 37, '{\"url\":\"/api/attendance\",\"body\":{\"date\":\"2026-09-03\",\"student_id\":1,\"assignment_id\":21,\"state\":\"present\"}}', '2026-09-03 09:02:38'),
(104, 'system', 'DELETE', '14', 14, '{\"url\":\"/api/curriculum-plans/14\"}', '2026-09-03 09:13:56'),
(105, 'system', 'DELETE', '15', 15, '{\"url\":\"/api/curriculum-plans/15\"}', '2026-09-03 09:14:03'),
(106, 'system', 'POST', 'colleges', 10, '{\"url\":\"/api/colleges\",\"body\":{\"name_ar\":\"الهندسة\",\"name_en\":\"Engineering\",\"code\":\"EE\",\"university_id\":1}}', '2026-09-03 09:17:17'),
(107, 'system', 'DELETE', '10', 10, '{\"url\":\"/api/colleges/10\"}', '2026-09-03 09:17:22'),
(108, 'system', 'POST', 'colleges', 11, '{\"url\":\"/api/colleges\",\"body\":{\"name_ar\":\"الهندسة\",\"name_en\":\"Engineering\",\"code\":\"EE\",\"university_id\":1}}', '2026-09-03 09:17:36'),
(109, 'system', 'POST', 'departments', 10, '{\"url\":\"/api/departments\",\"body\":{\"name_ar\":\"بكالوريوس - الهندسة الطبية الحيوية\",\"name_en\":\"B.Sc. - Biomedical Engineering\",\"code\":\"BBE\",\"college_id\":11}}', '2026-09-03 09:18:50'),
(110, 'system', 'POST', 'departments', 11, '{\"url\":\"/api/departments\",\"body\":{\"name_ar\":\"بكالوريوس - الهندسة النظم الالكترونية (اتصالات)\",\"name_en\":\"B.Sc. - Electronic systems Engineering -(Communication)\",\"code\":\"EE\",\"college_id\":11}}', '2026-09-03 09:20:36'),
(111, 'system', 'POST', 'departments', 12, '{\"url\":\"/api/departments\",\"body\":{\"name_ar\":\"بكالوريوس - الهندسة المدنية\",\"name_en\":\"B.Sc. -Civil Engineering\",\"code\":\"CVL\",\"college_id\":11}}', '2026-09-03 09:21:21'),
(112, 'system', 'POST', 'departments', 13, '{\"url\":\"/api/departments\",\"body\":{\"name_ar\":\"دبلوم - الهندسة الطبية الحيوية\",\"name_en\":\"Diploma - Biomedical Engineering\",\"code\":\"DBE\",\"college_id\":11}}', '2026-09-03 09:22:06'),
(113, 'system', 'POST', 'colleges', 12, '{\"url\":\"/api/colleges\",\"body\":{\"name_ar\":\"العلوم الادارية\",\"name_en\":\"Business Administration\",\"code\":\"BA\",\"university_id\":1}}', '2026-09-03 09:23:42'),
(114, 'system', 'POST', 'departments', 14, '{\"url\":\"/api/departments\",\"body\":{\"name_ar\":\"بكالوريوس - ادارة الاعمال\",\"name_en\":\"B.Sc. -Business Administration\",\"code\":\"BBA\",\"college_id\":12}}', '2026-09-03 09:24:48'),
(115, 'system', 'POST', 'departments', 15, '{\"url\":\"/api/departments\",\"body\":{\"name_ar\":\"بكالوريوس - المحاسبة\",\"name_en\":\"B.Sc. - Accounting\",\"code\":\"BAC\",\"college_id\":12}}', '2026-09-03 09:25:42'),
(116, 'system', 'POST', 'departments', 16, '{\"url\":\"/api/departments\",\"body\":{\"name_ar\":\"دبلوم - المحاسبة وادارة الاعمال\",\"name_en\":\"Diploma - Accounting & Business Administration\",\"code\":\"DAC\",\"college_id\":12}}', '2026-09-03 09:26:55'),
(117, 'system', 'POST', 'colleges', 13, '{\"url\":\"/api/colleges\",\"body\":{\"name_ar\":\"علم النفس والعلوم الانسانية\",\"name_en\":\"Psychology and Huminites\",\"code\":\"PYH\",\"university_id\":1}}', '2026-09-03 09:28:19'),
(118, 'system', 'POST', 'departments', 17, '{\"url\":\"/api/departments\",\"body\":{\"name_ar\":\"بكالوريوس - علم النفس\",\"name_en\":\"B.Sc. - Psychology\",\"code\":\"PSY\",\"college_id\":13}}', '2026-09-03 09:29:29'),
(119, 'system', 'POST', 'departments', 18, '{\"url\":\"/api/departments\",\"body\":{\"name_ar\":\"دبلوم - تمية المرأة والعلوم الاسرية\",\"name_en\":\"Diploma - Women Development\",\"code\":\"WOM\",\"college_id\":13}}', '2026-09-03 09:30:29'),
(120, 'system', 'POST', 'colleges', 14, '{\"url\":\"/api/colleges\",\"body\":{\"name_ar\":\"الطب\",\"name_en\":\"Medicine\",\"code\":\"MED\",\"university_id\":1}}', '2026-09-03 09:31:23'),
(121, 'system', 'POST', 'departments', 19, '{\"url\":\"/api/departments\",\"body\":{\"name_ar\":\"الطب والجراحة العامة\",\"name_en\":\"Medicine and Surgery\",\"code\":\"MEDSRG\",\"college_id\":14}}', '2026-09-03 09:32:13'),
(122, 'system', 'POST', 'colleges', 15, '{\"url\":\"/api/colleges\",\"body\":{\"name_ar\":\"الاسنان\",\"name_en\":\"Dentistry\",\"code\":\"DEN\",\"university_id\":1}}', '2026-09-03 09:32:57'),
(123, 'system', 'POST', 'departments', 20, '{\"url\":\"/api/departments\",\"body\":{\"name_ar\":\"طب الاسنان وجراحة الفم\",\"name_en\":\"Dentistry & Surgery\",\"code\":\"DENT\",\"college_id\":15}}', '2026-09-03 09:33:55'),
(124, 'system', 'POST', 'curriculum-plans', 16, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":10,\"level_id\":1,\"version_year\":2026,\"semester\":1}}', '2026-09-03 09:47:20'),
(125, 'system', 'POST', 'curriculum-plans', 17, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":11,\"level_id\":1,\"version_year\":2026,\"semester\":1}}', '2026-09-03 09:47:34'),
(126, 'system', 'POST', 'curriculum-plans', 18, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":12,\"level_id\":1,\"version_year\":2026,\"semester\":1}}', '2026-09-03 09:47:47'),
(127, 'system', 'POST', 'curriculum-plans', 19, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":13,\"level_id\":1,\"version_year\":2026,\"semester\":1}}', '2026-09-03 09:47:58'),
(128, 'system', 'POST', 'curriculum-plans', 20, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":10,\"level_id\":2,\"version_year\":2026,\"semester\":3}}', '2026-09-03 09:49:06'),
(129, 'system', 'POST', 'curriculum-plans', 21, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":10,\"level_id\":3,\"version_year\":2026,\"semester\":5}}', '2026-09-03 09:49:29'),
(130, 'system', 'POST', 'curriculum-plans', 22, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":10,\"level_id\":4,\"version_year\":2026,\"semester\":7}}', '2026-09-03 09:49:46'),
(131, 'system', 'POST', 'curriculum-plans', 23, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":10,\"level_id\":5,\"version_year\":2026,\"semester\":9}}', '2026-09-03 09:49:58'),
(132, 'system', 'POST', 'curriculum-plans', 24, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":11,\"level_id\":2,\"version_year\":2026,\"semester\":3}}', '2026-09-03 09:50:10'),
(133, 'system', 'POST', 'curriculum-plans', 25, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":11,\"level_id\":3,\"version_year\":2026,\"semester\":5}}', '2026-09-03 09:50:24'),
(134, 'system', 'POST', 'curriculum-plans', 26, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":11,\"level_id\":4,\"version_year\":2026,\"semester\":7}}', '2026-09-03 09:51:02'),
(135, 'system', 'POST', 'curriculum-plans', 27, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":11,\"level_id\":5,\"version_year\":2026,\"semester\":9}}', '2026-09-03 09:51:16'),
(136, 'system', 'POST', 'curriculum-plans', 29, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":13,\"level_id\":2,\"version_year\":2026,\"semester\":3}}', '2026-09-03 09:52:01'),
(137, 'system', 'POST', 'curriculum-plans', 30, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":13,\"level_id\":3,\"version_year\":2026,\"semester\":5}}', '2026-09-03 09:52:14'),
(138, 'system', 'POST', 'curriculum-plans', 31, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":12,\"level_id\":2,\"version_year\":2026,\"semester\":3}}', '2026-09-03 09:52:26'),
(139, 'system', 'POST', 'curriculum-plans', 32, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":12,\"level_id\":3,\"version_year\":2026,\"semester\":5}}', '2026-09-03 09:52:42'),
(140, 'system', 'POST', 'curriculum-plans', 33, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":12,\"level_id\":4,\"version_year\":2026,\"semester\":7}}', '2026-09-03 09:52:56'),
(141, 'system', 'POST', 'curriculum-plans', 34, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":1,\"level_id\":2,\"version_year\":2026,\"semester\":3}}', '2026-09-03 09:53:16'),
(142, 'system', 'POST', 'curriculum-plans', 35, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":1,\"level_id\":3,\"version_year\":2026,\"semester\":5}}', '2026-09-03 09:53:28'),
(143, 'system', 'POST', 'curriculum-plans', 36, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":1,\"level_id\":4,\"version_year\":2026,\"semester\":7}}', '2026-09-03 09:53:40'),
(144, 'system', 'POST', 'curriculum-plans', 37, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":2,\"level_id\":2,\"version_year\":2026,\"semester\":3}}', '2026-09-03 09:53:52'),
(145, 'system', 'POST', 'curriculum-plans', 38, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":2,\"level_id\":3,\"version_year\":2026,\"semester\":5}}', '2026-09-03 09:54:06'),
(146, 'system', 'POST', 'curriculum-plans', 39, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":2,\"level_id\":4,\"version_year\":2026,\"semester\":7}}', '2026-09-03 09:54:25'),
(147, 'system', 'POST', 'curriculum-plans', 40, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":3,\"level_id\":2,\"version_year\":2026,\"semester\":3}}', '2026-09-03 09:54:44'),
(148, 'system', 'POST', 'curriculum-plans', 41, '{\"url\":\"/api/curriculum-plans\",\"body\":{\"department_id\":3,\"level_id\":3,\"version_year\":2026,\"semester\":5}}', '2026-09-03 09:54:57'),
(149, 'system', 'POST', 'courses', 68, '{\"url\":\"/api/curriculum-plans/16/courses\",\"body\":{\"course_id\":33,\"credits\":3,\"course_type\":\"theory\"}}', '2026-09-03 09:57:36'),
(150, 'system', 'DELETE', '68', 16, '{\"url\":\"/api/curriculum-plans/16/courses/68\"}', '2026-09-03 09:57:51'),
(151, 'system', 'POST', 'courses', 69, '{\"url\":\"/api/curriculum-plans/16/courses\",\"body\":{\"course_id\":30,\"credits\":3,\"course_type\":\"theory\"}}', '2026-09-03 10:04:49'),
(152, 'system', 'POST', 'courses', 70, '{\"url\":\"/api/curriculum-plans/16/courses\",\"body\":{\"course_id\":29,\"credits\":1,\"course_type\":\"theory\"}}', '2026-09-03 10:05:28'),
(153, 'system', 'POST', 'courses', 71, '{\"url\":\"/api/curriculum-plans/16/courses\",\"body\":{\"course_id\":28,\"credits\":1,\"course_type\":\"theory\"}}', '2026-09-03 10:05:45'),
(154, 'system', 'POST', 'courses', 72, '{\"url\":\"/api/curriculum-plans/16/courses\",\"body\":{\"course_id\":33,\"credits\":3,\"course_type\":\"theory\"}}', '2026-09-03 10:06:15'),
(155, 'system', 'POST', 'courses', 73, '{\"url\":\"/api/curriculum-plans/16/courses\",\"body\":{\"course_id\":34,\"credits\":3,\"course_type\":\"theory\"}}', '2026-09-03 10:06:33'),
(156, 'system', 'POST', 'courses', 74, '{\"url\":\"/api/curriculum-plans/16/courses\",\"body\":{\"course_id\":1,\"credits\":3,\"course_type\":\"both\"}}', '2026-09-03 10:08:13'),
(157, 'system', 'POST', 'courses', 75, '{\"url\":\"/api/curriculum-plans/16/courses\",\"body\":{\"course_id\":36,\"credits\":3,\"course_type\":\"both\"}}', '2026-09-03 10:08:43'),
(158, 'system', 'POST', 'courses', 76, '{\"url\":\"/api/curriculum-plans/16/courses\",\"body\":{\"course_id\":35,\"credits\":3,\"course_type\":\"both\"}}', '2026-09-03 10:09:03'),
(159, 'system', 'POST', 'courses', 77, '{\"url\":\"/api/curriculum-plans/17/courses\",\"body\":{\"course_id\":30,\"credits\":3,\"course_type\":\"theory\"}}', '2026-09-03 10:10:20'),
(160, 'system', 'POST', 'courses', 78, '{\"url\":\"/api/curriculum-plans/17/courses\",\"body\":{\"course_id\":29,\"credits\":1,\"course_type\":\"theory\"}}', '2026-09-03 10:10:38'),
(161, 'system', 'POST', 'courses', 79, '{\"url\":\"/api/curriculum-plans/17/courses\",\"body\":{\"course_id\":28,\"credits\":1,\"course_type\":\"theory\"}}', '2026-09-03 10:10:53'),
(162, 'system', 'POST', 'courses', 80, '{\"url\":\"/api/curriculum-plans/17/courses\",\"body\":{\"course_id\":33,\"credits\":3,\"course_type\":\"theory\"}}', '2026-09-03 10:11:08'),
(163, 'system', 'POST', 'courses', 81, '{\"url\":\"/api/curriculum-plans/17/courses\",\"body\":{\"course_id\":34,\"credits\":3,\"course_type\":\"theory\"}}', '2026-09-03 10:11:23'),
(164, 'system', 'POST', 'courses', 82, '{\"url\":\"/api/curriculum-plans/17/courses\",\"body\":{\"course_id\":1,\"credits\":3,\"course_type\":\"both\"}}', '2026-09-03 10:11:37'),
(165, 'system', 'POST', 'courses', 83, '{\"url\":\"/api/curriculum-plans/17/courses\",\"body\":{\"course_id\":36,\"credits\":3,\"course_type\":\"both\"}}', '2026-09-03 10:11:46'),
(166, 'system', 'POST', 'courses', 84, '{\"url\":\"/api/curriculum-plans/17/courses\",\"body\":{\"course_id\":35,\"credits\":3,\"course_type\":\"both\"}}', '2026-09-03 10:11:56'),
(167, 'system', 'POST', 'cohorts', 14, '{\"url\":\"/api/cohorts\",\"body\":{\"plan_id\":16,\"name\":\"BBE1\",\"academic_year\":2026,\"semester\":1}}', '2026-09-03 10:14:33'),
(168, 'system', 'POST', 'cohorts', 15, '{\"url\":\"/api/cohorts\",\"body\":{\"plan_id\":16,\"name\":\"BBE1-KHR\",\"academic_year\":2026,\"semester\":1}}', '2026-09-03 10:21:11'),
(169, 'system', 'POST', 'assignments', 69, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":15,\"course_id\":1,\"teaching_mode\":\"on_site\",\"instructor_ids\":[2],\"ta_ids\":[2]}}', '2026-09-03 10:21:53'),
(170, 'system', 'POST', 'assignments', 70, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":15,\"course_id\":28,\"teaching_mode\":\"platform\",\"instructor_ids\":[],\"ta_ids\":[]}}', '2026-09-03 10:22:02'),
(171, 'system', 'POST', 'assignments', 71, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":15,\"course_id\":29,\"teaching_mode\":\"platform\",\"instructor_ids\":[],\"ta_ids\":[]}}', '2026-09-03 10:22:13'),
(172, 'system', 'POST', 'assignments', 72, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":15,\"course_id\":30,\"teaching_mode\":\"on_site\",\"instructor_ids\":[5],\"ta_ids\":[]}}', '2026-09-03 10:22:31'),
(173, 'system', 'POST', 'assignments', 73, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":15,\"course_id\":33,\"teaching_mode\":\"on_site\",\"instructor_ids\":[4],\"ta_ids\":[]}}', '2026-09-03 10:22:47'),
(174, 'system', 'POST', 'assignments', 74, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":15,\"course_id\":34,\"teaching_mode\":\"on_site\",\"instructor_ids\":[4],\"ta_ids\":[]}}', '2026-09-03 10:22:56'),
(175, 'system', 'POST', 'assignments', 75, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":15,\"course_id\":35,\"teaching_mode\":\"on_site\",\"instructor_ids\":[8],\"ta_ids\":[3]}}', '2026-09-03 10:23:16'),
(176, 'system', 'POST', 'assignments', 76, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":15,\"course_id\":36,\"teaching_mode\":\"on_site\",\"instructor_ids\":[6],\"ta_ids\":[3]}}', '2026-09-03 10:23:35'),
(177, 'system', 'POST', 'bulk', NULL, '{\"url\":\"/api/lecture-schedules/bulk\",\"body\":{\"records\":[{\"assignment_id\":69,\"day_of_week\":\"Saturday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"الكبري\"},{\"assignment_id\":72,\"day_of_week\":\"Saturday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"الكبري\"},{\"assignment_id\":73,\"day_of_week\":\"Sunday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\"},{\"assignment_id\":74,\"day_of_week\":\"Sunday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"1\"},{\"assignment_id\":71,\"day_of_week\":\"Sunday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"\"},{\"assignment_id\":70,\"day_of_week\":\"Sunday\",\"start_time\":\"14:00\",\"end_time\":\"16:00\",\"room\":\"\"},{\"assignment_id\":75,\"day_of_week\":\"Monday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\"},{\"assignment_id\":76,\"day_of_week\":\"Monday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"1\"}]}}', '2026-09-03 10:38:50'),
(178, 'system', 'POST', 'bulk', NULL, '{\"url\":\"/api/lecture-schedules/bulk\",\"body\":{\"records\":[{\"assignment_id\":69,\"day_of_week\":\"Saturday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"الكبري\"},{\"assignment_id\":76,\"day_of_week\":\"Saturday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"1\"},{\"assignment_id\":73,\"day_of_week\":\"Sunday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\"},{\"assignment_id\":74,\"day_of_week\":\"Sunday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"1\"},{\"assignment_id\":75,\"day_of_week\":\"Monday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\"},{\"assignment_id\":72,\"day_of_week\":\"Monday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"الكبري\"},{\"assignment_id\":70,\"day_of_week\":\"Monday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"\"},{\"assignment_id\":71,\"day_of_week\":\"Monday\",\"start_time\":\"14:00\",\"end_time\":\"16:00\",\"room\":\"\"}]}}', '2026-09-03 10:42:26'),
(179, 'system', 'POST', 'bulk', NULL, '{\"url\":\"/api/lecture-schedules/bulk\",\"body\":{\"records\":[{\"day_of_week\":\"Saturday\",\"room\":\"A101\",\"end_time\":\"10:00\",\"assignment_id\":21,\"campus_id\":1,\"start_time\":\"08:00\"}]}}', '2026-09-03 10:47:57'),
(180, 'system', 'POST', 'bulk', NULL, '{\"url\":\"/api/lecture-schedules/bulk\",\"body\":{\"records\":[{\"assignment_id\":69,\"day_of_week\":\"Saturday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"الكبري\"},{\"assignment_id\":72,\"day_of_week\":\"Saturday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"الكبري\"},{\"assignment_id\":73,\"day_of_week\":\"Sunday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\"},{\"assignment_id\":74,\"day_of_week\":\"Sunday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"الكبري\"},{\"assignment_id\":76,\"day_of_week\":\"Sunday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"1\"},{\"assignment_id\":75,\"day_of_week\":\"Monday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\"},{\"assignment_id\":70,\"day_of_week\":\"Monday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"\"},{\"assignment_id\":71,\"day_of_week\":\"Monday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"\"}]}}', '2026-09-03 10:56:10'),
(181, 'system', 'POST', 'cohorts', 16, '{\"url\":\"/api/cohorts\",\"body\":{\"plan_id\":16,\"name\":\"BBE1-PRT\",\"academic_year\":2026,\"semester\":1}}', '2026-09-03 10:58:45'),
(182, 'system', 'POST', 'instructors', 11, '{\"url\":\"/api/instructors\",\"body\":{\"title\":\"أ.\",\"first_name\":\"محمود\",\"last_name\":\"محمد\",\"email\":\"tativim480@elafans.com\"}}', '2026-09-03 11:00:13'),
(183, 'system', 'POST', 'instructors', 12, '{\"url\":\"/api/instructors\",\"body\":{\"title\":\"د.\",\"first_name\":\"ابوبكر\",\"last_name\":\"خالد\",\"email\":\"zozolak@hotmail.com\"}}', '2026-09-03 11:00:36'),
(184, 'system', 'POST', 'instructors', 13, '{\"url\":\"/api/instructors\",\"body\":{\"title\":\"أ.\",\"first_name\":\"احمد\",\"last_name\":\"محمود\",\"email\":\"zuhairhussienabaza@gmail.com\"}}', '2026-09-03 11:00:55'),
(185, 'system', 'POST', 'teaching-assistants', 5, '{\"url\":\"/api/teaching-assistants\",\"body\":{\"first_name\":\"داليا\",\"last_name\":\"المهيري\",\"email\":\"zozolak@hotmail.com\"}}', '2026-09-03 11:01:13'),
(186, 'system', 'POST', 'assignments', 77, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":16,\"course_id\":1,\"teaching_mode\":\"on_site\",\"instructor_ids\":[10],\"ta_ids\":[4]}}', '2026-09-03 11:01:47'),
(187, 'system', 'POST', 'assignments', 78, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":16,\"course_id\":28,\"teaching_mode\":\"platform\",\"instructor_ids\":[],\"ta_ids\":[]}}', '2026-09-03 11:01:55'),
(188, 'system', 'POST', 'assignments', 79, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":16,\"course_id\":29,\"teaching_mode\":\"platform\",\"instructor_ids\":[],\"ta_ids\":[]}}', '2026-09-03 11:02:04'),
(189, 'system', 'POST', 'assignments', 80, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":16,\"course_id\":30,\"teaching_mode\":\"on_site\",\"instructor_ids\":[13],\"ta_ids\":[]}}', '2026-09-03 11:02:15'),
(190, 'system', 'POST', 'assignments', 81, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":16,\"course_id\":33,\"teaching_mode\":\"on_site\",\"instructor_ids\":[12],\"ta_ids\":[]}}', '2026-09-03 11:02:26'),
(191, 'system', 'POST', 'assignments', 82, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":16,\"course_id\":34,\"teaching_mode\":\"on_site\",\"instructor_ids\":[12],\"ta_ids\":[]}}', '2026-09-03 11:02:33'),
(192, 'system', 'POST', 'assignments', 83, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":16,\"course_id\":35,\"teaching_mode\":\"on_site\",\"instructor_ids\":[9],\"ta_ids\":[5]}}', '2026-09-03 11:02:52'),
(193, 'system', 'POST', 'assignments', 84, '{\"url\":\"/api/assignments\",\"body\":{\"cohort_id\":16,\"course_id\":36,\"teaching_mode\":\"on_site\",\"instructor_ids\":[10],\"ta_ids\":[]}}', '2026-09-03 11:03:09'),
(194, 'system', 'PUT', '84', 84, '{\"url\":\"/api/assignments/84\",\"body\":{\"teaching_mode\":\"on_site\",\"instructor_ids\":[10],\"ta_ids\":[4]}}', '2026-09-03 11:03:20'),
(195, 'system', 'POST', 'bulk', NULL, '{\"url\":\"/api/lecture-schedules/bulk\",\"body\":{\"records\":[{\"assignment_id\":81,\"day_of_week\":\"Saturday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\"},{\"assignment_id\":82,\"day_of_week\":\"Saturday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"1\"},{\"assignment_id\":80,\"day_of_week\":\"Saturday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"\"},{\"assignment_id\":78,\"day_of_week\":\"Saturday\",\"start_time\":\"14:00\",\"end_time\":\"16:00\",\"room\":\"\"},{\"assignment_id\":77,\"day_of_week\":\"Sunday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"الكبري\"},{\"assignment_id\":84,\"day_of_week\":\"Sunday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"1\"},{\"assignment_id\":83,\"day_of_week\":\"Sunday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"1\"},{\"assignment_id\":79,\"day_of_week\":\"Sunday\",\"start_time\":\"14:00\",\"end_time\":\"16:00\",\"room\":\"\"}]}}', '2026-09-03 11:04:26'),
(196, 'system', 'POST', 'bulk', NULL, '{\"url\":\"/api/lecture-schedules/bulk\",\"body\":{\"records\":[{\"assignment_id\":77,\"day_of_week\":\"Saturday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"الكبري\",\"campus_id\":2},{\"assignment_id\":80,\"day_of_week\":\"Saturday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"الكبري\",\"campus_id\":2},{\"assignment_id\":78,\"day_of_week\":\"Saturday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"\",\"campus_id\":2},{\"assignment_id\":79,\"day_of_week\":\"Saturday\",\"start_time\":\"14:00\",\"end_time\":\"16:00\",\"room\":\"\",\"campus_id\":2},{\"assignment_id\":84,\"day_of_week\":\"Sunday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\",\"campus_id\":2},{\"assignment_id\":81,\"day_of_week\":\"Sunday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"1\",\"campus_id\":2},{\"assignment_id\":82,\"day_of_week\":\"Sunday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"1\",\"campus_id\":2},{\"assignment_id\":78,\"day_of_week\":\"Monday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"\",\"campus_id\":2}]}}', '2026-09-03 12:07:35'),
(197, 'system', 'POST', 'bulk', NULL, '{\"url\":\"/api/lecture-schedules/bulk\",\"body\":{\"records\":[{\"assignment_id\":69,\"day_of_week\":\"Saturday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"الكبرى\",\"campus_id\":1},{\"assignment_id\":72,\"day_of_week\":\"Saturday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"الكبري\",\"campus_id\":1},{\"assignment_id\":71,\"day_of_week\":\"Saturday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"\",\"campus_id\":1},{\"assignment_id\":70,\"day_of_week\":\"Saturday\",\"start_time\":\"14:00\",\"end_time\":\"16:00\",\"room\":\"\",\"campus_id\":1},{\"assignment_id\":73,\"day_of_week\":\"Sunday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\",\"campus_id\":1},{\"assignment_id\":74,\"day_of_week\":\"Sunday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"1\",\"campus_id\":1},{\"assignment_id\":76,\"day_of_week\":\"Monday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\",\"campus_id\":1},{\"assignment_id\":75,\"day_of_week\":\"Monday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"1\",\"campus_id\":1}]}}', '2026-09-03 12:57:26'),
(198, 'system', 'POST', 'bulk', NULL, '{\"url\":\"/api/lecture-schedules/bulk\",\"body\":{\"records\":[{\"assignment_id\":82,\"day_of_week\":\"Saturday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\",\"campus_id\":2},{\"assignment_id\":81,\"day_of_week\":\"Saturday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"1\",\"campus_id\":2},{\"assignment_id\":83,\"day_of_week\":\"Saturday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"1\",\"campus_id\":2},{\"assignment_id\":77,\"day_of_week\":\"Sunday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"الكبرى\",\"campus_id\":2},{\"assignment_id\":80,\"day_of_week\":\"Sunday\",\"start_time\":\"10:00\",\"end_time\":\"12:00\",\"room\":\"الكبري\",\"campus_id\":2},{\"assignment_id\":79,\"day_of_week\":\"Sunday\",\"start_time\":\"12:00\",\"end_time\":\"14:00\",\"room\":\"\",\"campus_id\":2},{\"assignment_id\":78,\"day_of_week\":\"Sunday\",\"start_time\":\"14:00\",\"end_time\":\"16:00\",\"room\":\"\",\"campus_id\":2},{\"assignment_id\":84,\"day_of_week\":\"Monday\",\"start_time\":\"08:00\",\"end_time\":\"10:00\",\"room\":\"1\",\"campus_id\":2}]}}', '2026-09-03 13:17:54'),
(199, 'system', 'POST', 'attendance', 37, '{\"url\":\"/api/attendance\",\"body\":{\"assignment_id\":21,\"date\":\"2026-09-03\",\"status\":\"present\",\"notes\":\"test supervisor valid\"}}', '2026-09-03 13:53:16'),
(200, 'system', 'DELETE', '37', 37, '{\"url\":\"/api/attendance/37\",\"body\":{}}', '2026-09-03 13:53:16');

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
(1, 'مجمع الخرطوم', 'Khartoum Campus', 'KRT', 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(2, 'مجمع بورتسودان', 'Port Sudan Campus', 'PTS', 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(3, 'مجمع القاهرة', 'Cairo Campus', 'CAI', 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(4, 'مجمع الرياض', 'Riyadh Campus', 'RUH', 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38');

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
(1, 1, 'CS2', 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(2, 2, 'CS4', 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(3, 3, 'CS6', 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(4, 4, 'CS8', 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(5, 5, 'IS2', 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(6, 6, 'IS4', 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(7, 7, 'IS6', 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(8, 8, 'IS8', 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(9, 9, 'IT2', 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(10, 10, 'IT4', 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(11, 11, 'IT6', 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(12, 1, 'CS2-PTS', 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38', 2),
(13, 2, 'CS4-PTS', 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38', 2),
(14, 16, 'BBE1', 2026, 1, '2026-09-03 10:14:33', '2026-09-03 10:14:33', NULL),
(15, 16, 'BBE1-KHR', 2026, 1, '2026-09-03 10:21:11', '2026-09-03 10:21:11', 1),
(16, 16, 'BBE1-PRT', 2026, 1, '2026-09-03 10:58:45', '2026-09-03 10:58:45', 2);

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
(35, 1, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(36, 1, 2, 2, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(37, 1, 16, 3, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(38, 1, 23, 4, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(39, 2, 3, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(40, 2, 4, 2, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(41, 2, 5, 3, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(42, 2, 6, 4, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(43, 2, 17, 5, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(44, 3, 7, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(45, 3, 8, 2, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(46, 3, 9, 3, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(47, 3, 10, 4, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(48, 3, 18, 5, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(49, 4, 11, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(50, 4, 12, 2, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(51, 4, 13, 3, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(52, 4, 14, 4, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(53, 5, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(54, 5, 2, 2, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(55, 5, 16, 3, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(56, 5, 23, 4, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(57, 6, 5, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(58, 6, 17, 2, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(59, 6, 18, 3, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(60, 6, 19, 4, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(61, 6, 3, 5, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(62, 7, 20, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(63, 7, 21, 2, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(64, 7, 22, 3, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(65, 7, 8, 4, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(66, 7, 6, 5, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(67, 8, 13, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(68, 8, 14, 2, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(69, 8, 11, 3, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(70, 8, 12, 4, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(71, 9, 23, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(72, 9, 1, 2, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(73, 9, 2, 3, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(74, 9, 16, 4, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(75, 10, 24, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(76, 10, 25, 2, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(77, 10, 26, 3, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(78, 10, 19, 4, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(79, 11, 27, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(80, 11, 11, 2, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(81, 11, 21, 3, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(82, 11, 8, 4, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(83, 14, 1, 1, '2026-09-03 10:14:33', '2026-09-03 10:14:33'),
(84, 14, 28, 2, '2026-09-03 10:14:33', '2026-09-03 10:14:33'),
(85, 14, 29, 3, '2026-09-03 10:14:33', '2026-09-03 10:14:33'),
(86, 14, 30, 4, '2026-09-03 10:14:33', '2026-09-03 10:14:33'),
(87, 14, 33, 5, '2026-09-03 10:14:33', '2026-09-03 10:14:33'),
(88, 14, 34, 6, '2026-09-03 10:14:33', '2026-09-03 10:14:33'),
(89, 14, 35, 7, '2026-09-03 10:14:33', '2026-09-03 10:14:33'),
(90, 14, 36, 8, '2026-09-03 10:14:33', '2026-09-03 10:14:33'),
(91, 15, 1, 1, '2026-09-03 10:21:11', '2026-09-03 10:21:11'),
(92, 15, 28, 2, '2026-09-03 10:21:11', '2026-09-03 10:21:11'),
(93, 15, 29, 3, '2026-09-03 10:21:11', '2026-09-03 10:21:11'),
(94, 15, 30, 4, '2026-09-03 10:21:11', '2026-09-03 10:21:11'),
(95, 15, 33, 5, '2026-09-03 10:21:11', '2026-09-03 10:21:11'),
(96, 15, 34, 6, '2026-09-03 10:21:11', '2026-09-03 10:21:11'),
(97, 15, 35, 7, '2026-09-03 10:21:11', '2026-09-03 10:21:11'),
(98, 15, 36, 8, '2026-09-03 10:21:11', '2026-09-03 10:21:11'),
(99, 16, 1, 1, '2026-09-03 10:58:45', '2026-09-03 10:58:45'),
(100, 16, 28, 2, '2026-09-03 10:58:45', '2026-09-03 10:58:45'),
(101, 16, 29, 3, '2026-09-03 10:58:45', '2026-09-03 10:58:45'),
(102, 16, 30, 4, '2026-09-03 10:58:45', '2026-09-03 10:58:45'),
(103, 16, 33, 5, '2026-09-03 10:58:45', '2026-09-03 10:58:45'),
(104, 16, 34, 6, '2026-09-03 10:58:45', '2026-09-03 10:58:45'),
(105, 16, 35, 7, '2026-09-03 10:58:45', '2026-09-03 10:58:45'),
(106, 16, 36, 8, '2026-09-03 10:58:45', '2026-09-03 10:58:45');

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
(1, 'كلية علوم الحاسوب وتقانة المعلومات', 'College of Computer Science and Information Technology', 'CSIT', 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(11, 'الهندسة', 'Engineering', 'ENG', 1, '2026-09-03 09:17:36', '2026-09-03 09:17:36'),
(12, 'العلوم الادارية', 'Business Administration', 'BA', 1, '2026-09-03 09:23:42', '2026-09-03 09:23:42'),
(13, 'علم النفس والعلوم الانسانية', 'Psychology and Huminites', 'PYH', 1, '2026-09-03 09:28:19', '2026-09-03 09:28:19'),
(14, 'الطب', 'Medicine', 'MED', 1, '2026-09-03 09:31:23', '2026-09-03 09:31:23'),
(15, 'الاسنان', 'Dentistry', 'DEN', 1, '2026-09-03 09:32:57', '2026-09-03 09:32:57');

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
(1, 'مقدمة في علوم الحاسوب', 'Introduction to Computer Science', 'CS101', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(2, 'البرمجة بلغة بايثون', 'Programming in Python', 'CS102', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(3, 'البرمجة بلغة جافا', 'Programming in Java', 'CS201', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(4, 'هياكل البيانات والخوارزميات', 'Data Structures & Algorithms', 'CS202', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(5, 'قواعد البيانات', 'Database Systems', 'CS301', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(6, 'الشبكات', 'Introduction to Computer Networks', 'CS302', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(7, 'نظم تشغيل', 'Operating Systems', 'CS401', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(8, 'هندسة البرمجيات', 'Software Engineering', 'CS402', 3, 0, 0, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(9, 'الذكاء الاصطناعي', 'Artificial Intelligence', 'CS403', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(10, 'واجهات المستخدم', 'Human Computer Interaction', 'CS404', 3, 0, 0, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(11, 'الأمن السيبراني', 'Cyber Security', 'CS501', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(12, 'تعلم الآلة', 'Machine Learning', 'CS502', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(13, 'البحث العلمي', 'Research Methods', 'CS503', 3, 0, 0, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(14, 'التخرج 1', 'Senior Project 1', 'CS601', 1, 0, 0, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(15, 'التخرج 2', 'Senior Project 2', 'CS602', 1, 0, 0, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(16, 'مقدمة في نظم المعلومات', 'Introduction to Information Systems', 'IS101', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(17, 'تحليل وتصميم النظم', 'System Analysis & Design', 'IS201', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(18, 'نظم المعلومات الإدارية', 'Management Information Systems', 'IS301', 3, 0, 0, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(19, 'إدارة شبكات الحاسوب', 'Network Management', 'IS302', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(20, 'وسائط متعددة', 'Multimedia', 'IS401', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(21, 'أمن المعلومات', 'Information Security', 'IS402', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(22, 'التجارة الإلكترونية', 'E-Commerce', 'IS403', 3, 0, 0, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(23, 'مقدمة في تقنية المعلومات', 'Introduction to Information Technology', 'IT101', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(24, 'صيانة الحاسوب', 'Computer Maintenance', 'IT201', 2, 2, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(25, 'إدارة قواعد البيانات', 'Database Administration', 'IT301', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(26, 'برمجة الويب', 'Web Programming', 'IT302', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(27, 'شبكات الحاسوب المتقدمة', 'Advanced Computer Networks', 'IT401', 3, 1, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(28, '', 'Islamic Studies I', 'HM032', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(29, '', 'Arabic Language I', 'HM022', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(30, '', 'English Language I', 'HM012', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(32, '', 'Introduction to Computing', 'CS013', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(33, '', 'Calculus I', 'MS013', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(34, '', 'Algebra & Geometry', 'MS023', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(35, '', 'General Physics', 'PH014', 4, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(36, 'الكيمياء', 'General Chemistry', 'CH014', 4, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(37, '', 'Islamic Studies II', 'HM072', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(38, '', 'Arabic Language II', 'HM052', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(40, '', 'English Language II', 'HM042', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(41, '', 'Biophysics', 'PH024', 4, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(42, '', 'Calculus II', 'MS033', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(43, '', 'Engineering Drawing I', 'GE023', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(44, '', 'Mechanics', 'GE012', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(45, '', 'English Language III', 'HM062', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(46, 'برمجة الحواسيب', 'Computer Programming', 'CS023', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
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
(63, 'الدوائر الرقمية (1)', 'Digital Circuits I', 'EE043', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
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
(82, 'التصوير التشخيصي (1)', 'Diagnostic Imaging I', 'BE023', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(83, 'التصوير التشخيصي (2)', 'Diagnostic imaging II', 'BE033', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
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
(96, 'الشبكات العصبية والذكاء الاصطناعي', 'Neural network & artificial intelligence', 'BE113', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(97, '', 'Industrial Management', 'SS012', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(98, '', 'Biomedical Engineering Training II', 'TR033', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(99, '', 'Artificial Organs & Tissue Engineering', 'BE123', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(101, '', 'Hospital Engineering', 'BE133', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(102, '', 'Quality Control & Safety', 'SS032', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(103, 'العلاج بالاشعه', 'Radiotherapy', 'BE143', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(104, '', 'Selected Topic in biomedical engineering', 'BE163', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(105, '', 'Final Year Project II', 'BE176', 6, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(106, '', 'Optics & Heat', 'PH013', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(107, '', 'Electricity & Magnetism ', 'PH023', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(108, '', 'Mechanics', 'PH033', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(109, '', 'Sudanese Studies', 'HM122', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(110, '', 'Solid State Theory ', 'PH043', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(111, '', 'Computer Aided Engineering Drawing', 'BE713', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(112, '', 'Modern Physics', 'PH053', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(113, 'هياكل البيانات والخوارزميات', 'Data Structure and Algorithms', 'CS033', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(114, '', 'Environmental Science and Technology', 'SS052', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(115, '', 'Electronics Laboratory I', 'EEL12', 2, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(116, '', 'Technical and Professional Writing ', 'SS041', 1, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(117, '', 'Probability and Statistics', 'MS123', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(118, '', 'Materials Technology', 'BE032', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(119, '', 'Electromagnetic Fields Theory ', 'EE793', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(120, '', 'Electronics Laboratory II', 'EEL22', 2, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(121, '', 'Engineering Thermodynamics ', 'BE022', 2, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(122, '', 'Electronics Laboratory III', 'EEL32', 2, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(123, '', '3rd Year Project', 'EEL42', 2, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(124, '', 'Analogue Network Design', 'EE713', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(125, '', 'Communication Engineering I', 'EE723', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(126, '', 'Microprocessors Systems & Assembly', 'EE233', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(127, '', 'Feedback Control Systems', 'EE143', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(128, '', 'Digital Signal Processing', 'EE173', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(129, '', 'Instrumentations ', 'EE753', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(130, '', 'Electronics Laboratory IV', 'EEL52', 2, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(131, '', 'Communication Engineering II', 'EE163', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(132, '', 'Control Engineering', 'EE183', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(133, '', 'Introduction to VSLI Systems', 'EE213', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(134, '', 'Computer Architecture & Organization', 'EE7233', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(135, '', 'Computer Aided Circuit Analysis', 'EE203', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(136, '', 'Electronics Laboratory V', 'EEL62', 2, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(137, '', 'Optical Communications', 'EE303', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(138, '', 'Digital Switching Systems', 'EE313', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(139, '', 'Antennas & Wave Propagation', 'EE323', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(140, '', 'Information theory & coding', 'EE373', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(141, '', 'Mobile Communication ', 'EE353', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(142, '', 'Advanced Communication Lab I ', 'EEL72', 2, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(143, '', 'Data Communications', 'EE343', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(144, '', 'Video Engineering & Image Processing', 'EE333', 3, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(145, '', 'Performance engineering ', 'EE383', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(146, '', 'Radio System Design ', 'EE363', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(147, '', 'Select Topics in Telecom(CDMA Technology)', 'EE393', 3, 0, 0, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(148, '', 'Advanced Communication Lab II ', 'EEL92', 2, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(149, '', 'Final Year Project', 'EE506', 6, 1, 1, '0000-00-00 00:00:00', '0000-00-00 00:00:00');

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
(1, 1, 1, 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(2, 1, 2, 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(3, 1, 3, 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(4, 1, 4, 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(5, 1, 5, 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(6, 2, 1, 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(7, 2, 2, 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(8, 2, 3, 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(9, 2, 4, 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(10, 2, 5, 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(11, 3, 1, 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(12, 3, 2, 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(13, 3, 3, 2024, 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(16, 10, 1, 2026, 1, '2026-09-03 09:47:20', '2026-09-03 09:47:20'),
(17, 11, 1, 2026, 1, '2026-09-03 09:47:34', '2026-09-03 09:47:34'),
(18, 12, 1, 2026, 1, '2026-09-03 09:47:47', '2026-09-03 09:47:47'),
(19, 13, 1, 2026, 1, '2026-09-03 09:47:58', '2026-09-03 09:47:58'),
(20, 10, 2, 2026, 3, '2026-09-03 09:49:06', '2026-09-03 09:49:06'),
(21, 10, 3, 2026, 5, '2026-09-03 09:49:29', '2026-09-03 09:49:29'),
(22, 10, 4, 2026, 7, '2026-09-03 09:49:46', '2026-09-03 09:49:46'),
(23, 10, 5, 2026, 9, '2026-09-03 09:49:58', '2026-09-03 09:49:58'),
(24, 11, 2, 2026, 3, '2026-09-03 09:50:10', '2026-09-03 09:50:10'),
(25, 11, 3, 2026, 5, '2026-09-03 09:50:24', '2026-09-03 09:50:24'),
(26, 11, 4, 2026, 7, '2026-09-03 09:51:02', '2026-09-03 09:51:02'),
(27, 11, 5, 2026, 9, '2026-09-03 09:51:16', '2026-09-03 09:51:16'),
(29, 13, 2, 2026, 3, '2026-09-03 09:52:01', '2026-09-03 09:52:01'),
(30, 13, 3, 2026, 5, '2026-09-03 09:52:14', '2026-09-03 09:52:14'),
(31, 12, 2, 2026, 3, '2026-09-03 09:52:26', '2026-09-03 09:52:26'),
(32, 12, 3, 2026, 5, '2026-09-03 09:52:42', '2026-09-03 09:52:42'),
(33, 12, 4, 2026, 7, '2026-09-03 09:52:56', '2026-09-03 09:52:56'),
(34, 1, 2, 2026, 3, '2026-09-03 09:53:16', '2026-09-03 09:53:16'),
(35, 1, 3, 2026, 5, '2026-09-03 09:53:28', '2026-09-03 09:53:28'),
(36, 1, 4, 2026, 7, '2026-09-03 09:53:40', '2026-09-03 09:53:40'),
(37, 2, 2, 2026, 3, '2026-09-03 09:53:52', '2026-09-03 09:53:52'),
(38, 2, 3, 2026, 5, '2026-09-03 09:54:06', '2026-09-03 09:54:06'),
(39, 2, 4, 2026, 7, '2026-09-03 09:54:25', '2026-09-03 09:54:25'),
(40, 3, 2, 2026, 3, '2026-09-03 09:54:44', '2026-09-03 09:54:44'),
(41, 3, 3, 2026, 5, '2026-09-03 09:54:57', '2026-09-03 09:54:57');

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
(1, 'علوم حاسوب', 'Computer Science', 'CS', 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(2, 'نظم معلومات', 'Information Systems', 'IS', 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(3, 'دبلوم تقنية معلومات', 'Information Technology Diploma', 'IT', 1, '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(10, 'بكالوريوس - الهندسة الطبية الحيوية', 'B.Sc. - Biomedical Engineering', 'BBE', 11, '2026-09-03 09:18:50', '2026-09-03 09:18:50'),
(11, 'بكالوريوس - الهندسة النظم الالكترونية (اتصالات)', 'B.Sc. - Electronic systems Engineering -(Communication)', 'EE', 11, '2026-09-03 09:20:36', '2026-09-03 09:20:36'),
(12, 'بكالوريوس - الهندسة المدنية', 'B.Sc. -Civil Engineering', 'CVL', 11, '2026-09-03 09:21:21', '2026-09-03 09:21:21'),
(13, 'دبلوم - الهندسة الطبية الحيوية', 'Diploma - Biomedical Engineering', 'DBE', 11, '2026-09-03 09:22:06', '2026-09-03 09:22:06'),
(14, 'بكالوريوس - ادارة الاعمال', 'B.Sc. -Business Administration', 'BBA', 12, '2026-09-03 09:24:48', '2026-09-03 09:24:48'),
(15, 'بكالوريوس - المحاسبة', 'B.Sc. - Accounting', 'BAC', 12, '2026-09-03 09:25:42', '2026-09-03 09:25:42'),
(16, 'دبلوم - المحاسبة وادارة الاعمال', 'Diploma - Accounting & Business Administration', 'DAC', 12, '2026-09-03 09:26:55', '2026-09-03 09:26:55'),
(17, 'بكالوريوس - علم النفس', 'B.Sc. - Psychology', 'PSY', 13, '2026-09-03 09:29:29', '2026-09-03 09:29:29'),
(18, 'دبلوم - تمية المرأة والعلوم الاسرية', 'Diploma - Women Development', 'WOM', 13, '2026-09-03 09:30:29', '2026-09-03 09:30:29'),
(19, 'الطب والجراحة العامة', 'Medicine and Surgery', 'MEDSRG', 14, '2026-09-03 09:32:13', '2026-09-03 09:32:13'),
(20, 'طب الاسنان وجراحة الفم', 'Dentistry & Surgery', 'DENT', 15, '2026-09-03 09:33:55', '2026-09-03 09:33:55');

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
(1, 'ريمون', 'شوقي', 'د.', 'raymond@albayan.edu', '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(2, 'زهير', 'اباظة', 'أ.', 'zuhair@albayan.edu', '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(3, 'محمد', 'حامد', 'أ.', 'mohamed@albayan.edu', '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(4, 'سارة', 'ال GOODMAN', 'د.', 'sara@albayan.edu', '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(5, 'أحمد', 'الرشيدي', 'أ.', 'ahmed@albayan.edu', '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(6, 'فاطمة', 'العليمي', 'د.', 'fatima@albayan.edu', '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(7, 'خالد', 'المطيري', 'أ.', 'khaled@albayan.edu', '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(8, 'نورة', 'العتيبي', 'د.', 'noura@albayan.edu', '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(9, 'هاني', 'الزين', 'د.', 'hany@albayan.edu', '2026-09-03 08:56:38', '2026-09-03 08:56:38', 2),
(10, 'سلمى', 'بشير', 'أ.', 'salma@albayan.edu', '2026-09-03 08:56:38', '2026-09-03 08:56:38', 2),
(11, 'محمود', 'محمد', 'أ.', 'tativim480@elafans.com', '2026-09-03 11:00:13', '2026-09-03 11:00:13', 2),
(12, 'ابوبكر', 'خالد', 'د.', 'zozolak@hotmail.com', '2026-09-03 11:00:36', '2026-09-03 11:00:36', 2),
(13, 'احمد', 'محمود', 'أ.', 'zuhairhussienabaza@gmail.com', '2026-09-03 11:00:55', '2026-09-03 11:00:55', 2);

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
(26, '026_campus_columns.js', 8, '2026-09-02 00:38:15'),
(27, '027_college_columns.js', 9, '2026-09-03 08:56:17'),
(28, '028_lecture_schedules_campus.js', 10, '2026-09-03 10:47:36'),
(29, '029_supervisor_role.js', 11, '2026-09-03 13:50:24');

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
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `campus_id` int(10) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `lecture_schedules`
--

INSERT INTO `lecture_schedules` (`id`, `assignment_id`, `day_of_week`, `start_time`, `end_time`, `room`, `created_at`, `updated_at`, `campus_id`) VALUES
(1, 69, 'Saturday', '08:00:00', '10:00:00', 'الكبرى', '2026-09-03 12:57:26', '2026-09-03 12:57:26', 1),
(2, 72, 'Saturday', '10:00:00', '12:00:00', 'الكبري', '2026-09-03 12:57:26', '2026-09-03 12:57:26', 1),
(3, 71, 'Saturday', '12:00:00', '14:00:00', '', '2026-09-03 12:57:26', '2026-09-03 12:57:26', 1),
(4, 70, 'Saturday', '14:00:00', '16:00:00', '', '2026-09-03 12:57:26', '2026-09-03 12:57:26', 1),
(5, 73, 'Sunday', '08:00:00', '10:00:00', '1', '2026-09-03 12:57:26', '2026-09-03 12:57:26', 1),
(6, 74, 'Sunday', '10:00:00', '12:00:00', '1', '2026-09-03 12:57:26', '2026-09-03 12:57:26', 1),
(7, 76, 'Monday', '08:00:00', '10:00:00', '1', '2026-09-03 12:57:26', '2026-09-03 12:57:26', 1),
(8, 75, 'Monday', '12:00:00', '14:00:00', '1', '2026-09-03 12:57:26', '2026-09-03 12:57:26', 1),
(9, 82, 'Saturday', '08:00:00', '10:00:00', '1', '2026-09-03 13:17:54', '2026-09-03 13:17:54', 2),
(10, 81, 'Saturday', '10:00:00', '12:00:00', '1', '2026-09-03 13:17:54', '2026-09-03 13:17:54', 2),
(11, 83, 'Saturday', '12:00:00', '14:00:00', '1', '2026-09-03 13:17:54', '2026-09-03 13:17:54', 2),
(12, 77, 'Sunday', '08:00:00', '10:00:00', 'الكبرى', '2026-09-03 13:17:54', '2026-09-03 13:17:54', 2),
(13, 80, 'Sunday', '10:00:00', '12:00:00', 'الكبري', '2026-09-03 13:17:54', '2026-09-03 13:17:54', 2),
(14, 79, 'Sunday', '12:00:00', '14:00:00', '', '2026-09-03 13:17:54', '2026-09-03 13:17:54', 2),
(15, 78, 'Sunday', '14:00:00', '16:00:00', '', '2026-09-03 13:17:54', '2026-09-03 13:17:54', 2),
(16, 84, 'Monday', '08:00:00', '10:00:00', '1', '2026-09-03 13:17:54', '2026-09-03 13:17:54', 2);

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
(1, 1, '1', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(2, 2, '2', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(3, 3, '3', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(4, 4, '4', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(5, 5, '5', '2026-09-03 08:56:38', '2026-09-03 08:56:38');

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
(20, 1, 1, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(21, 1, 2, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(22, 1, 16, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(23, 1, 23, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(24, 2, 3, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(25, 2, 4, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(26, 2, 5, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(27, 2, 6, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(28, 2, 17, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(29, 3, 7, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(30, 3, 8, 3, 'theory', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(31, 3, 9, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(32, 3, 10, 3, 'theory', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(33, 3, 18, 3, 'theory', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(34, 4, 11, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(35, 4, 12, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(36, 4, 13, 3, 'theory', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(37, 4, 14, 1, 'theory', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(38, 5, 1, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(39, 5, 2, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(40, 5, 16, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(41, 5, 23, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(42, 6, 5, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(43, 6, 17, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(44, 6, 18, 3, 'theory', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(45, 6, 19, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(46, 6, 3, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(47, 7, 20, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(48, 7, 21, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(49, 7, 22, 3, 'theory', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(50, 7, 8, 3, 'theory', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(51, 7, 6, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(52, 8, 13, 3, 'theory', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(53, 8, 14, 1, 'theory', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(54, 8, 11, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(55, 8, 12, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(56, 9, 23, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(57, 9, 1, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(58, 9, 2, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(59, 9, 16, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(60, 10, 24, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(61, 10, 25, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(62, 10, 26, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(63, 10, 19, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(64, 11, 27, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(65, 11, 11, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(66, 11, 21, 3, 'both', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(67, 11, 8, 3, 'theory', '2026-09-03 08:56:38', '2026-09-03 08:56:38'),
(69, 16, 30, 3, 'theory', '2026-09-03 10:04:49', '2026-09-03 10:04:49'),
(70, 16, 29, 1, 'theory', '2026-09-03 10:05:28', '2026-09-03 10:05:28'),
(71, 16, 28, 1, 'theory', '2026-09-03 10:05:45', '2026-09-03 10:05:45'),
(72, 16, 33, 3, 'theory', '2026-09-03 10:06:15', '2026-09-03 10:06:15'),
(73, 16, 34, 3, 'theory', '2026-09-03 10:06:33', '2026-09-03 10:06:33'),
(74, 16, 1, 3, 'both', '2026-09-03 10:08:13', '2026-09-03 10:08:13'),
(75, 16, 36, 3, 'both', '2026-09-03 10:08:43', '2026-09-03 10:08:43'),
(76, 16, 35, 3, 'both', '2026-09-03 10:09:03', '2026-09-03 10:09:03'),
(77, 17, 30, 3, 'theory', '2026-09-03 10:10:20', '2026-09-03 10:10:20'),
(78, 17, 29, 1, 'theory', '2026-09-03 10:10:38', '2026-09-03 10:10:38'),
(79, 17, 28, 1, 'theory', '2026-09-03 10:10:53', '2026-09-03 10:10:53'),
(80, 17, 33, 3, 'theory', '2026-09-03 10:11:08', '2026-09-03 10:11:08'),
(81, 17, 34, 3, 'theory', '2026-09-03 10:11:23', '2026-09-03 10:11:23'),
(82, 17, 1, 3, 'both', '2026-09-03 10:11:37', '2026-09-03 10:11:37'),
(83, 17, 36, 3, 'both', '2026-09-03 10:11:45', '2026-09-03 10:11:45'),
(84, 17, 35, 3, 'both', '2026-09-03 10:11:55', '2026-09-03 10:11:55');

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
(21, 1, 1, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(22, 1, 2, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(23, 1, 16, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(24, 1, 23, 'platform', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(25, 2, 3, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(26, 2, 4, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(27, 2, 5, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(28, 2, 6, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(29, 2, 17, 'online', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(30, 3, 7, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(31, 3, 8, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(32, 3, 9, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(33, 3, 10, 'online', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(34, 3, 18, 'platform', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(35, 4, 11, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(36, 4, 12, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(37, 4, 13, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(38, 4, 14, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(39, 5, 1, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(40, 5, 2, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(41, 5, 16, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(42, 5, 23, 'platform', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(43, 6, 5, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(44, 6, 17, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(45, 6, 18, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(46, 6, 19, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(47, 6, 3, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(48, 7, 20, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(49, 7, 21, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(50, 7, 22, 'online', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(51, 7, 8, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(52, 7, 6, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(53, 8, 13, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(54, 8, 14, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(55, 8, 11, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(56, 8, 12, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(57, 9, 23, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(58, 9, 1, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(59, 9, 2, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(60, 9, 16, 'online', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(61, 10, 24, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(62, 10, 25, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(63, 10, 26, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(64, 10, 19, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(65, 11, 27, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(66, 11, 11, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(67, 11, 21, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(68, 11, 8, 'on_site', '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(69, 15, 1, 'on_site', '2026-09-03 10:21:53', '2026-09-03 10:21:53'),
(70, 15, 28, 'platform', '2026-09-03 10:22:02', '2026-09-03 10:22:02'),
(71, 15, 29, 'platform', '2026-09-03 10:22:13', '2026-09-03 10:22:13'),
(72, 15, 30, 'on_site', '2026-09-03 10:22:31', '2026-09-03 10:22:31'),
(73, 15, 33, 'on_site', '2026-09-03 10:22:47', '2026-09-03 10:22:47'),
(74, 15, 34, 'on_site', '2026-09-03 10:22:56', '2026-09-03 10:22:56'),
(75, 15, 35, 'on_site', '2026-09-03 10:23:16', '2026-09-03 10:23:16'),
(76, 15, 36, 'on_site', '2026-09-03 10:23:35', '2026-09-03 10:23:35'),
(77, 16, 1, 'on_site', '2026-09-03 11:01:47', '2026-09-03 11:01:47'),
(78, 16, 28, 'platform', '2026-09-03 11:01:55', '2026-09-03 11:01:55'),
(79, 16, 29, 'platform', '2026-09-03 11:02:04', '2026-09-03 11:02:04'),
(80, 16, 30, 'on_site', '2026-09-03 11:02:15', '2026-09-03 11:02:15'),
(81, 16, 33, 'on_site', '2026-09-03 11:02:25', '2026-09-03 11:02:25'),
(82, 16, 34, 'on_site', '2026-09-03 11:02:33', '2026-09-03 11:02:33'),
(83, 16, 35, 'on_site', '2026-09-03 11:02:52', '2026-09-03 11:02:52'),
(84, 16, 36, 'on_site', '2026-09-03 11:03:09', '2026-09-03 11:03:09');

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
(1, 'محمد', 'حامد', 'ta.mohamed@albayan.edu', '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(2, 'عمر', 'ال宿舎', 'ta.omar@albayan.edu', '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(3, 'ليلى', 'الحسني', 'ta.layla@albayan.edu', '2026-09-03 08:56:38', '2026-09-03 08:56:38', 1),
(4, 'رانيا', 'عبد الرحمن', 'ta.rania@albayan.edu', '2026-09-03 08:56:38', '2026-09-03 08:56:38', 2),
(5, 'داليا', 'المهيري', 'zozolak@hotmail.com', '2026-09-03 11:01:13', '2026-09-03 11:01:13', 2);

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
(1, 'جامعة البيان', 'Al-Bayan University', '/img/university-logo.png', '2026-09-03 08:56:38', '2026-09-03 08:56:38');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(10) UNSIGNED NOT NULL,
  `username` varchar(100) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `role` enum('admin','coordinator','dean','supervisor','viewer') NOT NULL DEFAULT 'viewer',
  `department_code` varchar(50) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `last_login` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `campus_id` int(10) UNSIGNED DEFAULT NULL,
  `college_id` int(10) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password_hash`, `full_name`, `role`, `department_code`, `is_active`, `last_login`, `created_at`, `updated_at`, `campus_id`, `college_id`) VALUES
(1, 'admin', '$2b$10$zQe4rrqTm64FSKn9SrmyBO9xlbc3w9KjlJQNmX9TXBpCG1ucPZtw2', 'مسؤول النظام', 'admin', NULL, 1, '2026-09-03 14:05:02', '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL, NULL),
(2, 'cs_coord', '$2b$10$zQe4rrqTm64FSKn9SrmyBO9xlbc3w9KjlJQNmX9TXBpCG1ucPZtw2', 'منسّق قسم علوم الحاسوب', 'coordinator', 'CS', 1, '2026-09-03 13:52:11', '2026-09-03 08:56:39', '2026-09-03 08:56:39', 1, 1),
(3, 'is_coord', '$2b$10$zQe4rrqTm64FSKn9SrmyBO9xlbc3w9KjlJQNmX9TXBpCG1ucPZtw2', 'منسّق قسم نظم المعلومات', 'coordinator', 'IS', 1, '2026-09-03 11:16:09', '2026-09-03 08:56:39', '2026-09-03 08:56:39', 1, 1),
(4, 'viewer', '$2b$10$zQe4rrqTm64FSKn9SrmyBO9xlbc3w9KjlJQNmX9TXBpCG1ucPZtw2', 'مشاهد التقارير', 'viewer', NULL, 1, '2026-09-03 08:56:39', '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL, NULL),
(5, 'cs_pts', '$2b$10$zQe4rrqTm64FSKn9SrmyBO9xlbc3w9KjlJQNmX9TXBpCG1ucPZtw2', 'منسّق قسم الحاسوب - بورتسودان', 'coordinator', 'CS', 1, '2026-09-03 08:56:39', '2026-09-03 08:56:39', '2026-09-03 08:56:39', 2, 1),
(6, 'dean', '$2b$10$zQe4rrqTm64FSKn9SrmyBO9xlbc3w9KjlJQNmX9TXBpCG1ucPZtw2', 'عميد كلية علوم الحاسوب', 'dean', NULL, 1, '2026-09-03 13:52:11', '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL, 1),
(11, 'bbe_coord_khr', '$2b$10$Ohn1ktvPTOXhdJgqfZixS.JkAePKGAzSm4Uhj06wQOy.5UPtFpUpq', 'منسق قسم هندسة طبية', 'coordinator', 'BBE', 1, '2026-09-03 14:09:01', '2026-09-03 10:19:05', '2026-09-03 10:19:05', 1, 11),
(12, 'bbe_coord_prt', '$2b$10$at8aeKUejgvvrOGf.0NZ4.Mi.C1l0peVJRmOu2jP.v8aOkZOf9PPG', 'منسق قسم  طبية', 'coordinator', 'BBE', 1, '2026-09-03 14:02:26', '2026-09-03 10:57:23', '2026-09-03 10:57:23', 2, 11),
(13, 'supervisor', '$2b$10$JYz10HoKFP5Bx8Hxq.sna.YPTitiv9KXyPC4EtgO5Qmh6cAVspVZC', 'م. ادارى الحاسوب', 'supervisor', NULL, 1, '2026-09-03 14:07:07', '2026-09-03 13:50:51', '2026-09-03 13:50:51', 1, 1),
(14, 'ee-super', '$2b$10$H1sfRHqab9i1Z5kUYV6F7eqDeU0rS/ZRsrbw8hsFh9pFhpcaPz1MK', 'م. اداري هندسة', 'supervisor', NULL, 1, '2026-09-03 14:10:39', '2026-09-03 13:57:11', '2026-09-03 13:57:11', 1, 11);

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

--
-- Dumping data for table `weekly_entries`
--

INSERT INTO `weekly_entries` (`id`, `assignment_id`, `period_id`, `lectures_count`, `labs_count`, `midterm`, `sim`, `test`, `quiz`, `notes`, `created_at`, `updated_at`, `date`) VALUES
(10, 21, 5, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(11, 22, 5, 2, 2, 0, 0, 0, 1, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(12, 23, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(13, 24, 5, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(14, 25, 5, 2, 2, 0, 0, 1, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(15, 26, 5, 2, 1, 1, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(16, 27, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(17, 28, 5, 2, 1, 0, 1, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(18, 29, 5, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(19, 30, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(20, 31, 5, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(21, 32, 5, 2, 1, 0, 0, 0, 1, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(22, 33, 5, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(23, 34, 5, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(24, 35, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(25, 36, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(26, 37, 5, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(27, 38, 5, 1, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(28, 39, 5, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(29, 40, 5, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(30, 41, 5, 2, 1, 0, 0, 1, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(31, 42, 5, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(32, 43, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(33, 44, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(34, 45, 5, 2, 0, 1, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(35, 46, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(36, 47, 5, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(37, 48, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(38, 49, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(39, 50, 5, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(40, 51, 5, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(41, 52, 5, 2, 1, 0, 0, 0, 1, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(42, 53, 5, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(43, 54, 5, 1, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(44, 55, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(45, 56, 5, 2, 1, 1, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(46, 57, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(47, 58, 5, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(48, 59, 5, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(49, 60, 5, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(50, 61, 5, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(51, 62, 5, 2, 1, 0, 0, 1, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(52, 63, 5, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(53, 64, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(54, 65, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(55, 66, 5, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(56, 67, 5, 2, 1, 1, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(57, 68, 5, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(58, 21, 1, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(59, 22, 1, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(60, 23, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(61, 24, 1, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(62, 25, 1, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(63, 26, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(64, 27, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(65, 28, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(66, 29, 1, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(67, 30, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(68, 31, 1, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(69, 32, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(70, 33, 1, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(71, 34, 1, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(72, 35, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(73, 36, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(74, 37, 1, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(75, 38, 1, 1, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(76, 39, 1, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(77, 40, 1, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(78, 41, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(79, 42, 1, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(80, 43, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(81, 44, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(82, 45, 1, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(83, 46, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(84, 47, 1, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(85, 48, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(86, 49, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(87, 50, 1, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(88, 51, 1, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(89, 52, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(90, 53, 1, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(91, 54, 1, 1, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(92, 55, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(93, 56, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(94, 57, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(95, 58, 1, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(96, 59, 1, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(97, 60, 1, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(98, 61, 1, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(99, 62, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(100, 63, 1, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(101, 64, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(102, 65, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(103, 66, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(104, 67, 1, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(105, 68, 1, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(106, 21, 2, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(107, 22, 2, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(108, 23, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(109, 24, 2, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(110, 25, 2, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(111, 26, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(112, 27, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(113, 28, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(114, 29, 2, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(115, 30, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(116, 31, 2, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(117, 32, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(118, 33, 2, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(119, 34, 2, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(120, 35, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(121, 36, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(122, 37, 2, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(123, 38, 2, 1, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(124, 39, 2, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(125, 40, 2, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(126, 41, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(127, 42, 2, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(128, 43, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(129, 44, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(130, 45, 2, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(131, 46, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(132, 47, 2, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(133, 48, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(134, 49, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(135, 50, 2, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(136, 51, 2, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(137, 52, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(138, 53, 2, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(139, 54, 2, 1, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(140, 55, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(141, 56, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(142, 57, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(143, 58, 2, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(144, 59, 2, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(145, 60, 2, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(146, 61, 2, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(147, 62, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(148, 63, 2, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(149, 64, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(150, 65, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(151, 66, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(152, 67, 2, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(153, 68, 2, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(154, 21, 3, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(155, 22, 3, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(156, 23, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(157, 24, 3, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(158, 25, 3, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(159, 26, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(160, 27, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(161, 28, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(162, 29, 3, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(163, 30, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(164, 31, 3, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(165, 32, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(166, 33, 3, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(167, 34, 3, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(168, 35, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(169, 36, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(170, 37, 3, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(171, 38, 3, 1, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(172, 39, 3, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(173, 40, 3, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(174, 41, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(175, 42, 3, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(176, 43, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(177, 44, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(178, 45, 3, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(179, 46, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(180, 47, 3, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(181, 48, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(182, 49, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(183, 50, 3, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(184, 51, 3, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(185, 52, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(186, 53, 3, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(187, 54, 3, 1, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(188, 55, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(189, 56, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(190, 57, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(191, 58, 3, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(192, 59, 3, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(193, 60, 3, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(194, 61, 3, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(195, 62, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(196, 63, 3, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(197, 64, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(198, 65, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(199, 66, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(200, 67, 3, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(201, 68, 3, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(202, 21, 4, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(203, 22, 4, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(204, 23, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(205, 24, 4, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(206, 25, 4, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(207, 26, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(208, 27, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(209, 28, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(210, 29, 4, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(211, 30, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(212, 31, 4, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(213, 32, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(214, 33, 4, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(215, 34, 4, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(216, 35, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(217, 36, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(218, 37, 4, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(219, 38, 4, 1, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(220, 39, 4, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(221, 40, 4, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(222, 41, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(223, 42, 4, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(224, 43, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(225, 44, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(226, 45, 4, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(227, 46, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(228, 47, 4, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(229, 48, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(230, 49, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(231, 50, 4, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(232, 51, 4, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(233, 52, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(234, 53, 4, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(235, 54, 4, 1, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(236, 55, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(237, 56, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(238, 57, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(239, 58, 4, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(240, 59, 4, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(241, 60, 4, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(242, 61, 4, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(243, 62, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(244, 63, 4, 2, 2, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(245, 64, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(246, 65, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(247, 66, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(248, 67, 4, 2, 1, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL),
(249, 68, 4, 2, 0, 0, 0, 0, 0, NULL, '2026-09-03 08:56:39', '2026-09-03 08:56:39', NULL);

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
(1, 1, '2024-09-01', '2024-09-07', 2024, 1, '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(2, 2, '2024-09-08', '2024-09-14', 2024, 1, '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(3, 3, '2024-09-15', '2024-09-21', 2024, 1, '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(4, 4, '2024-09-22', '2024-09-28', 2024, 1, '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(5, 5, '2024-09-29', '2024-10-05', 2024, 1, '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(6, 6, '2024-10-06', '2024-10-12', 2024, 1, '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(7, 7, '2024-10-13', '2024-10-19', 2024, 1, '2026-09-03 08:56:39', '2026-09-03 08:56:39'),
(8, 8, '2024-10-20', '2024-10-26', 2024, 1, '2026-09-03 08:56:39', '2026-09-03 08:56:39');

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
  ADD KEY `lecture_schedules_assignment_id_foreign` (`assignment_id`),
  ADD KEY `lecture_schedules_campus_id_foreign` (`campus_id`);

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
  ADD KEY `users_campus_id_foreign` (`campus_id`),
  ADD KEY `users_college_id_foreign` (`college_id`);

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
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=69;

--
-- AUTO_INCREMENT for table `assignment_tas`
--
ALTER TABLE `assignment_tas`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `audit_logs`
--
ALTER TABLE `audit_logs`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=201;

--
-- AUTO_INCREMENT for table `campuses`
--
ALTER TABLE `campuses`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `cohorts`
--
ALTER TABLE `cohorts`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `cohort_course_schedules`
--
ALTER TABLE `cohort_course_schedules`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=107;

--
-- AUTO_INCREMENT for table `colleges`
--
ALTER TABLE `colleges`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `courses`
--
ALTER TABLE `courses`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=150;

--
-- AUTO_INCREMENT for table `curriculum_plans`
--
ALTER TABLE `curriculum_plans`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=42;

--
-- AUTO_INCREMENT for table `departments`
--
ALTER TABLE `departments`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `instructors`
--
ALTER TABLE `instructors`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `instructor_attendance`
--
ALTER TABLE `instructor_attendance`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=38;

--
-- AUTO_INCREMENT for table `knex_migrations`
--
ALTER TABLE `knex_migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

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
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=85;

--
-- AUTO_INCREMENT for table `ta_attendance`
--
ALTER TABLE `ta_attendance`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `teaching_assignments`
--
ALTER TABLE `teaching_assignments`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=85;

--
-- AUTO_INCREMENT for table `teaching_assistants`
--
ALTER TABLE `teaching_assistants`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `universities`
--
ALTER TABLE `universities`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `weekly_entries`
--
ALTER TABLE `weekly_entries`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=250;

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
  ADD CONSTRAINT `lecture_schedules_assignment_id_foreign` FOREIGN KEY (`assignment_id`) REFERENCES `teaching_assignments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `lecture_schedules_campus_id_foreign` FOREIGN KEY (`campus_id`) REFERENCES `campuses` (`id`) ON DELETE SET NULL;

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
  ADD CONSTRAINT `users_campus_id_foreign` FOREIGN KEY (`campus_id`) REFERENCES `campuses` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `users_college_id_foreign` FOREIGN KEY (`college_id`) REFERENCES `colleges` (`id`) ON DELETE SET NULL;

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
