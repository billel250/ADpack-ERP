-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 06, 2026 at 07:04 PM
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
-- Database: `dbadpack`
--

-- --------------------------------------------------------

--
-- Table structure for table `absences`
--

CREATE TABLE `absences` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `employee_id` bigint(20) UNSIGNED NOT NULL,
  `type` varchar(191) NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `reason` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `clients`
--

CREATE TABLE `clients` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `first_name` varchar(191) NOT NULL,
  `last_name` varchar(191) NOT NULL,
  `email` varchar(191) NOT NULL,
  `phone` varchar(191) DEFAULT NULL,
  `company` varchar(191) DEFAULT NULL,
  `nif` varchar(191) DEFAULT NULL,
  `address` varchar(191) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `clients`
--

INSERT INTO `clients` (`id`, `first_name`, `last_name`, `email`, `phone`, `company`, `nif`, `address`, `created_at`, `updated_at`) VALUES
(9, 'Benali', 'Ahmed', 'benaliahmed@gmail.com', '0656502010', 'BIFA', '1200052578', 'zone industriel didouche mourade constontine', '2026-04-10 20:57:43', '2026-04-12 18:59:51'),
(10, 'Akni', 'imad', 'akniimad@gmail.com', '0770412576', 'izem', '9875755631', 'bejaia , algerie', '2026-04-10 22:07:57', '2026-04-12 18:59:43'),
(11, 'Boussbaa', 'Said', 'sboussbaasaid@gmail.com', '0542211842', 'Ifri', '1205460160416301', 'Boumerdes , Alger', '2026-04-12 18:52:51', '2026-04-12 18:53:08'),
(12, 'Benhabyles', 'Noufel', 'benhabylesnoufel@xn--gmail-xk1c.com', '0568891206', 'boisson ramy', '1584578451321', 'alger', '2026-04-15 20:37:52', '2026-04-15 20:37:52');

-- --------------------------------------------------------

--
-- Table structure for table `commands`
--

CREATE TABLE `commands` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `client_id` bigint(20) UNSIGNED NOT NULL,
  `reference` varchar(191) NOT NULL,
  `type` varchar(191) NOT NULL,
  `quantity` int(11) NOT NULL,
  `command_date` date NOT NULL,
  `status` varchar(191) NOT NULL DEFAULT 'en attente',
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `trip_status` enum('pas_encore','en_cours','termine') NOT NULL DEFAULT 'pas_encore',
  `delivery_method` enum('societe','livreur') DEFAULT NULL,
  `transmission_status` enum('en_attente','envoye') NOT NULL DEFAULT 'en_attente',
  `dispatch_date` date DEFAULT NULL,
  `dispatch_method` varchar(191) DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `commands`
--

INSERT INTO `commands` (`id`, `client_id`, `reference`, `type`, `quantity`, `command_date`, `status`, `is_read`, `created_at`, `updated_at`, `trip_status`, `delivery_method`, `transmission_status`, `dispatch_date`, `dispatch_method`, `user_id`) VALUES
(60, 12, '2026 - 00001', 'standard', 0, '2026-04-15', 'envoyée', 0, '2026-04-15 20:47:28', '2026-04-15 20:47:49', 'pas_encore', NULL, 'en_attente', NULL, NULL, 9),
(61, 10, '2026 - 00002', 'standard', 0, '2026-04-15', 'envoyée', 0, '2026-04-15 20:52:47', '2026-04-15 20:53:02', 'pas_encore', NULL, 'en_attente', NULL, NULL, 9),
(62, 11, '2026 - 00003', 'standard', 0, '2026-04-16', 'envoyée', 0, '2026-04-16 15:13:12', '2026-04-16 15:13:35', 'pas_encore', NULL, 'en_attente', NULL, NULL, 9),
(63, 10, '2026 - 00004', 'standard', 0, '2026-04-16', 'envoyée', 0, '2026-04-16 16:57:17', '2026-04-16 16:57:41', 'pas_encore', NULL, 'en_attente', NULL, NULL, 9),
(64, 9, '2026 - 00005', 'standard', 0, '2026-04-16', 'envoyée', 0, '2026-04-16 17:03:25', '2026-04-16 17:04:01', 'pas_encore', NULL, 'en_attente', NULL, NULL, 9),
(65, 11, '2026 - 00006', 'standard', 0, '2026-04-16', 'envoyée', 0, '2026-04-16 17:04:47', '2026-04-16 17:05:06', 'pas_encore', NULL, 'en_attente', NULL, NULL, 9),
(66, 12, '2026 - 00007', 'standard', 0, '2026-04-16', 'envoyée', 0, '2026-04-16 17:10:24', '2026-04-16 17:10:45', 'pas_encore', NULL, 'en_attente', NULL, NULL, 9),
(67, 10, '2026 - 00008', 'standard', 0, '2026-04-16', 'envoyée', 0, '2026-04-16 17:11:26', '2026-04-16 17:14:54', 'pas_encore', NULL, 'en_attente', NULL, NULL, 9),
(69, 12, '2026 - 00009', 'standard', 0, '2026-04-16', 'envoyée', 0, '2026-04-16 17:16:42', '2026-04-16 17:16:59', 'pas_encore', NULL, 'en_attente', NULL, NULL, 9),
(70, 9, '2026 - 00010', 'standard', 0, '2026-04-17', 'envoyée', 0, '2026-04-17 14:52:35', '2026-04-17 14:55:21', 'pas_encore', NULL, 'en_attente', NULL, NULL, 10),
(71, 9, '2026 - 00011', 'standard', 0, '2026-05-02', 'envoyée', 0, '2026-05-02 11:27:40', '2026-05-02 11:32:17', 'termine', 'societe', 'en_attente', '2026-05-13', NULL, 10),
(72, 10, '2026 - 00012', 'standard', 0, '2026-05-02', 'envoyée', 0, '2026-05-02 11:41:32', '2026-05-02 11:42:53', 'pas_encore', NULL, 'en_attente', NULL, NULL, 9),
(73, 9, '2026 - 00013', 'standard', 0, '2026-05-06', 'envoyée', 0, '2026-05-06 14:44:40', '2026-05-06 14:44:55', 'pas_encore', NULL, 'en_attente', NULL, NULL, 9),
(74, 10, '2026 - 00014', 'standard', 0, '2026-05-06', 'envoyée', 0, '2026-05-06 14:45:46', '2026-05-06 14:46:06', 'pas_encore', NULL, 'en_attente', NULL, NULL, 9),
(75, 11, '2026 - 00015', 'standard', 0, '2026-05-06', 'envoyée', 0, '2026-05-06 14:46:37', '2026-05-06 14:47:03', 'pas_encore', NULL, 'en_attente', NULL, NULL, 9),
(76, 9, '2026 - 00016', 'standard', 0, '2026-05-06', 'envoyée', 0, '2026-05-06 14:47:38', '2026-05-06 14:48:05', 'pas_encore', NULL, 'en_attente', NULL, NULL, 9);

-- --------------------------------------------------------

--
-- Table structure for table `command_product`
--

CREATE TABLE `command_product` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `command_id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED NOT NULL,
  `quantity_used` decimal(12,2) DEFAULT NULL,
  `price_unit` decimal(10,2) DEFAULT NULL,
  `unit_of_measure` varchar(191) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `tva_rate` decimal(5,2) NOT NULL DEFAULT 19.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `command_product`
--

INSERT INTO `command_product` (`id`, `command_id`, `product_id`, `quantity_used`, `price_unit`, `unit_of_measure`, `created_at`, `updated_at`, `tva_rate`) VALUES
(63, 60, 31, 500.00, 320.00, 'Kg', '2026-04-15 20:47:28', '2026-04-15 20:47:49', 19.00),
(64, 61, 31, 500.00, 320.00, 'Kg', '2026-04-15 20:52:47', '2026-04-15 20:53:02', 19.00),
(65, 62, 33, 100.00, 340.00, 'Kg', '2026-04-16 15:13:13', '2026-04-16 15:13:35', 19.00),
(67, 64, 20, 100.00, 20.00, 'pieces', '2026-04-16 17:03:25', '2026-04-16 17:04:01', 19.00),
(68, 65, 20, 100.00, 120.00, 'Kg', '2026-04-16 17:04:47', '2026-04-16 17:05:06', 19.00),
(69, 66, 20, 600.00, 120.00, 'Kg', '2026-04-16 17:10:24', '2026-04-16 17:10:45', 19.00),
(70, 67, 20, 100.00, 120.00, 'Kg', '2026-04-16 17:11:26', '2026-04-16 17:14:54', 19.00),
(76, 70, 20, 10.00, 160.00, 'Kg', '2026-04-17 14:52:36', '2026-04-17 14:55:21', 19.00),
(77, 70, 21, 1200.00, 30.00, 'pieces', '2026-04-17 14:52:36', '2026-04-17 14:55:21', 19.00),
(78, 71, 20, 822.00, 20.00, 'pieces', '2026-05-02 11:27:41', '2026-05-02 11:28:58', 19.00),
(79, 72, 20, 100.00, 20.00, 'pieces', '2026-05-02 11:41:32', '2026-05-02 11:42:53', 19.00),
(80, 73, 20, 500.00, 160.00, 'Kg', '2026-05-06 14:44:40', '2026-05-06 14:44:55', 19.00),
(81, 74, 20, 350.00, 160.00, 'Kg', '2026-05-06 14:45:46', '2026-05-06 14:46:06', 19.00),
(82, 75, 20, 50.00, 160.00, 'Kg', '2026-05-06 14:46:38', '2026-05-06 14:47:03', 19.00),
(83, 76, 20, 50.00, 160.00, 'Kg', '2026-05-06 14:47:38', '2026-05-06 14:48:05', 19.00),
(84, 69, 31, 100.00, 270.00, 'Kg', '2026-05-06 15:23:10', '2026-05-06 15:23:10', 19.00),
(85, 63, 37, 100.00, 330.00, 'Kg', '2026-05-06 15:23:26', '2026-05-06 15:23:26', 19.00);

-- --------------------------------------------------------

--
-- Table structure for table `employees`
--

CREATE TABLE `employees` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `first_name` varchar(191) NOT NULL,
  `last_name` varchar(191) NOT NULL,
  `email` varchar(191) NOT NULL,
  `phone` varchar(191) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `hire_date` date NOT NULL,
  `position` varchar(191) NOT NULL,
  `salary` decimal(10,2) NOT NULL,
  `status` enum('active','inactive') NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `employees`
--

INSERT INTO `employees` (`id`, `first_name`, `last_name`, `email`, `phone`, `address`, `date_of_birth`, `hire_date`, `position`, `salary`, `status`, `created_at`, `updated_at`) VALUES
(3, 'Merouani', 'Djawed', 'merouanidjawed@gmail.com', '0556686682', 'Uv 06 , cité 490 Longementps Ali mendjli', '1984-11-20', '2010-01-11', 'Tchnicien', 100000.00, 'active', '2026-04-10 21:34:18', '2026-05-02 11:40:18');

-- --------------------------------------------------------

--
-- Table structure for table `factures`
--

CREATE TABLE `factures` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `client_id` bigint(20) UNSIGNED NOT NULL,
  `reference` varchar(191) NOT NULL,
  `subtotal_ht` decimal(12,2) NOT NULL DEFAULT 0.00,
  `tva_rate` decimal(5,2) NOT NULL DEFAULT 19.00,
  `tva_amount` decimal(12,2) NOT NULL DEFAULT 0.00,
  `total_amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `paid_amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `status` varchar(191) NOT NULL DEFAULT 'non payée',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `factures`
--

INSERT INTO `factures` (`id`, `client_id`, `reference`, `subtotal_ht`, `tva_rate`, `tva_amount`, `total_amount`, `paid_amount`, `status`, `created_at`, `updated_at`, `user_id`) VALUES
(54, 10, '2026/00001', 320000.00, 19.00, 60800.00, 380800.00, 380800.00, 'paid', '2026-04-15 20:11:18', '2026-04-15 20:11:18', 9),
(55, 9, '2026/00002', 25000.00, 19.00, 4750.00, 29750.00, 29750.00, 'paid', '2026-04-15 20:11:29', '2026-04-15 20:11:29', 9),
(57, 11, '2026/00003', 710000.00, 19.00, 134900.00, 844900.00, 844900.00, 'paid', '2026-04-15 20:33:23', '2026-04-15 20:33:23', 9),
(58, 12, '2026/00004', 160000.00, 19.00, 30400.00, 190400.00, 190400.00, 'paid', '2026-04-15 20:47:49', '2026-04-15 20:47:49', 9),
(59, 10, '2026/00005', 160000.00, 19.00, 30400.00, 190400.00, 190400.00, 'paid', '2026-04-15 20:53:02', '2026-04-15 20:53:02', 9),
(60, 11, '2026/00006', 34000.00, 19.00, 6460.00, 40460.00, 40460.00, 'paid', '2026-04-16 15:13:35', '2026-04-16 15:13:35', 9),
(61, 10, '2026/00007', 2000.00, 19.00, 380.00, 2380.00, 2380.00, 'paid', '2026-04-16 16:57:41', '2026-04-16 16:57:41', 9),
(62, 9, '2026/00008', 2000.00, 19.00, 380.00, 2380.00, 2380.00, 'paid', '2026-04-16 17:04:01', '2026-04-16 17:04:01', 9),
(63, 11, '2026/00009', 12000.00, 19.00, 2280.00, 14280.00, 14280.00, 'paid', '2026-04-16 17:05:06', '2026-04-16 17:05:06', 9),
(64, 12, '2026/00010', 72000.00, 19.00, 13680.00, 85680.00, 85680.00, 'paid', '2026-04-16 17:10:45', '2026-04-16 17:10:45', 9),
(65, 10, '2026/00011', 13000.00, 19.00, 2470.00, 15470.00, 15470.00, 'paid', '2026-04-16 17:14:54', '2026-04-16 17:14:54', 9),
(66, 12, '2026/00012', 2700.00, 19.00, 513.00, 3213.00, 3213.00, 'paid', '2026-04-16 17:16:59', '2026-04-16 17:16:59', 9),
(67, 9, '2026/00013', 37600.00, 19.00, 7144.00, 44744.00, 44744.00, 'paid', '2026-04-17 14:55:21', '2026-04-17 14:58:48', 11),
(68, 9, '2026/00014', 16440.00, 19.00, 3123.60, 19563.60, 19562.60, 'partial', '2026-05-02 11:28:58', '2026-05-02 11:29:35', 11),
(69, 10, '2026/00015', 2000.00, 19.00, 380.00, 2380.00, 2380.00, 'paid', '2026-05-02 11:42:53', '2026-05-02 11:43:29', 9),
(70, 9, '2026/00016', 80000.00, 19.00, 15200.00, 95200.00, 95200.00, 'paid', '2026-05-06 14:44:55', '2026-05-06 14:44:55', 9),
(71, 10, '2026/00017', 56000.00, 19.00, 10640.00, 66640.00, 66640.00, 'paid', '2026-05-06 14:46:06', '2026-05-06 14:46:06', 9),
(72, 11, '2026/00018', 8000.00, 19.00, 1520.00, 9520.00, 9520.00, 'paid', '2026-05-06 14:47:03', '2026-05-06 14:47:03', 9),
(73, 9, '2026/00019', 8000.00, 19.00, 1520.00, 9520.00, 9520.00, 'paid', '2026-05-06 14:48:05', '2026-05-06 14:48:05', 9);

-- --------------------------------------------------------

--
-- Table structure for table `facture_commands`
--

CREATE TABLE `facture_commands` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `facture_id` bigint(20) UNSIGNED NOT NULL,
  `command_id` bigint(20) UNSIGNED NOT NULL,
  `price_unit` decimal(10,2) NOT NULL,
  `command_amount` decimal(10,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `facture_commands`
--

INSERT INTO `facture_commands` (`id`, `facture_id`, `command_id`, `price_unit`, `command_amount`, `created_at`, `updated_at`) VALUES
(58, 58, 60, 320.00, 160000.00, '2026-04-15 20:47:49', '2026-04-15 20:47:49'),
(59, 59, 61, 320.00, 160000.00, '2026-04-15 20:53:02', '2026-04-15 20:53:02'),
(60, 60, 62, 340.00, 34000.00, '2026-04-16 15:13:35', '2026-04-16 15:13:35'),
(61, 61, 63, 10.00, 2000.00, '2026-04-16 16:57:41', '2026-04-16 16:57:41'),
(62, 62, 64, 20.00, 2000.00, '2026-04-16 17:04:01', '2026-04-16 17:04:01'),
(63, 63, 65, 120.00, 12000.00, '2026-04-16 17:05:06', '2026-04-16 17:05:06'),
(64, 64, 66, 120.00, 72000.00, '2026-04-16 17:10:45', '2026-04-16 17:10:45'),
(65, 65, 67, 130.00, 13000.00, '2026-04-16 17:14:54', '2026-04-16 17:14:54'),
(66, 66, 69, 130.00, 2700.00, '2026-04-16 17:16:59', '2026-04-16 17:16:59'),
(67, 67, 70, 190.00, 37600.00, '2026-04-17 14:55:21', '2026-04-17 14:55:21'),
(68, 68, 71, 20.00, 16440.00, '2026-05-02 11:28:58', '2026-05-02 11:28:58'),
(69, 69, 72, 20.00, 2000.00, '2026-05-02 11:42:53', '2026-05-02 11:42:53'),
(70, 70, 73, 160.00, 80000.00, '2026-05-06 14:44:55', '2026-05-06 14:44:55'),
(71, 71, 74, 160.00, 56000.00, '2026-05-06 14:46:06', '2026-05-06 14:46:06'),
(72, 72, 75, 160.00, 8000.00, '2026-05-06 14:47:03', '2026-05-06 14:47:03'),
(73, 73, 76, 160.00, 8000.00, '2026-05-06 14:48:05', '2026-05-06 14:48:05');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(191) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(191) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '2014_10_12_000000_create_users_table', 1),
(2, '2014_10_12_100000_create_password_resets_table', 1),
(3, '2019_08_19_000000_create_failed_jobs_table', 1),
(4, '2019_12_14_000001_create_personal_access_tokens_table', 1),
(5, '2025_12_26_144209_add_role_to_users_table', 1),
(6, '2025_12_26_151531_create_clients_table', 1),
(7, '2025_12_27_185920_create_commands_table', 1),
(8, '2025_12_28_230157_add_type_quantity_to_commands_table', 1),
(9, '2026_01_12_223050_create_factures_table', 1),
(10, '2026_01_12_223051_create_facture_commands_table', 1),
(11, '2026_01_17_190001_create_products_table', 1),
(12, '2026_01_17_190002_create_commands_product_table', 1),
(13, '2026_01_30_232932_create_payments_table', 1),
(14, '2026_02_16_171042_add_tva_fields_to_factures', 1),
(15, '2026_02_16_171254_create_settings_table', 1),
(16, '2026_02_16_220307_add_tva_rate_to_command_product', 1),
(17, '2026_02_16_222412_remove_tva_rate_from_factures', 1),
(18, '2026_03_31_121310_add_is_read_to_commands_table', 2),
(19, '2026_04_01_095530_add_category_to_products_table', 3),
(20, '2026_04_01_102632_create_employees_table', 4),
(21, '2026_04_01_102637_create_absences_table', 4),
(23, '2026_04_01_112839_create_overtimes_table', 5),
(24, '2026_04_03_165537_add_tracking_fields_to_commands_table', 6),
(25, '2026_04_08_114500_add_user_id_to_commands_and_factures', 7),
(26, '2026_04_08_123000_add_created_by_to_users_table', 7),
(27, '2026_04_12_133512_add_unit_of_measure_to_products_table', 8),
(28, '2026_04_12_133658_add_unit_of_measure_to_command_product_table', 9),
(29, '2026_04_12_134552_change_quantity_to_decimal_in_tables', 10),
(30, '2026_04_12_184938_add_nif_to_clients_table', 11),
(31, '2026_04_16_145426_add_dual_prices_to_products_table', 12);

-- --------------------------------------------------------

--
-- Table structure for table `overtimes`
--

CREATE TABLE `overtimes` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `employee_id` bigint(20) UNSIGNED NOT NULL,
  `date` date NOT NULL,
  `hours` decimal(8,2) NOT NULL DEFAULT 1.00,
  `price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `reason` varchar(191) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `password_resets`
--

CREATE TABLE `password_resets` (
  `email` varchar(191) NOT NULL,
  `token` varchar(191) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `facture_id` bigint(20) UNSIGNED NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_date` date NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`id`, `facture_id`, `amount`, `payment_date`, `created_at`, `updated_at`) VALUES
(15, 67, 13000.00, '2026-04-18', '2026-04-17 14:58:48', '2026-04-17 14:58:48'),
(16, 68, 9562.00, '2026-05-02', '2026-05-02 11:29:35', '2026-05-02 11:29:35'),
(17, 69, 2150.00, '2026-05-02', '2026-05-02 11:43:29', '2026-05-02 11:43:29');

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(191) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(191) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(191) NOT NULL,
  `unit_of_measure` varchar(191) DEFAULT NULL,
  `category` varchar(191) DEFAULT NULL,
  `quantity` decimal(12,2) DEFAULT NULL,
  `purchase_price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `sale_price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `alert_quantity` decimal(12,2) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `sale_price_kg` decimal(12,2) NOT NULL DEFAULT 0.00,
  `sale_price_piece` decimal(12,2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `unit_of_measure`, `category`, `quantity`, `purchase_price`, `sale_price`, `alert_quantity`, `created_at`, `updated_at`, `sale_price_kg`, `sale_price_piece`) VALUES
(20, 'etiquette non conforme 86.5*50', 'Kg', 'fluor rouge', 1000.00, 150.00, 210.00, 1000.00, '2026-04-09 16:21:25', '2026-05-06 14:49:19', 160.00, 1.20),
(21, 'etiquette non conforme salem 60mm*100mm', 'Kg', 'fluor rouge', 1300.00, 160.00, 220.00, 10.00, '2026-04-09 16:22:03', '2026-05-06 14:40:53', 170.00, 1.30),
(22, 'etiquette rouge 100mm*75', NULL, 'fluor rouge', 2500.00, 170.00, 230.00, 10.00, '2026-04-09 16:23:20', '2026-05-06 14:40:45', 180.00, 1.40),
(23, 'etiquette rouge 60mm*100', 'Kg', 'fluor rouge', 2500.00, 180.00, 240.00, 10.00, '2026-04-09 16:23:47', '2026-05-06 14:40:37', 190.00, 1.50),
(24, 'etiquette rouge fluor 100mm/124mm', 'Kg', 'fluor rouge', 2400.00, 190.00, 250.00, 10.00, '2026-04-09 16:25:57', '2026-05-06 14:40:31', 200.00, 1.90),
(25, 'etiquette rouge produit dangereux 99mm*60mm', NULL, 'fluor rouge', 2500.00, 200.00, 260.00, 10.00, '2026-04-09 16:27:02', '2026-05-06 14:40:24', 210.00, 1.70),
(26, 'etiquette rouge vierge 100mm*100', NULL, 'fluor rouge', 2500.00, 210.00, 270.00, 10.00, '2026-04-09 16:27:38', '2026-05-06 14:40:15', 220.00, 1.90),
(27, 'etiquette rouge vierge 55 mm*25 mm', NULL, 'fluor rouge', 2500.00, 220.00, 280.00, 10.00, '2026-04-09 16:28:14', '2026-05-06 14:40:06', 230.00, 2.20),
(28, 'etiquette rouge vierge 86.5mm*50 mm', NULL, 'fluor rouge', 2500.00, 230.00, 290.00, 10.00, '2026-04-09 16:29:09', '2026-05-06 14:39:52', 240.00, 1.80),
(29, 'cliche etiquette isoctine', NULL, 'S2450', 2500.00, 240.00, 300.00, 10.00, '2026-04-09 16:30:28', '2026-05-06 14:39:43', 250.00, 1.50),
(30, 'etiquette glucose 5% flacon 500 ml 100*124', NULL, 'S2450', 2500.00, 250.00, 310.00, 10.00, '2026-04-09 16:31:26', '2026-05-06 14:39:37', 260.00, 1.50),
(31, 'etiquette flacon aciclovir N.S 4%', NULL, 'S2450', 500.00, 260.00, 320.00, 10.00, '2026-04-09 16:32:18', '2026-05-06 14:39:32', 270.00, 1.50),
(32, 'etiquette flacon aciclovir N.S 4% 86,5mm/50mm', NULL, 'S2450', 1500.00, 270.00, 330.00, 10.00, '2026-04-09 16:33:17', '2026-05-06 14:39:25', 280.00, 1.50),
(33, 'etiquette isoperidil H-02123 FAB09/23 PER 09/26', NULL, 'S2450', 1400.00, 280.00, 340.00, 10.00, '2026-04-09 16:34:49', '2026-05-06 14:39:18', 290.00, 1.60),
(34, 'etiquette 140*63', NULL, 'S2450', 1500.00, 290.00, 350.00, 10.00, '2026-04-09 16:35:35', '2026-05-06 14:39:08', 300.00, 1.50),
(35, 'etiquette 150mm*75mm', NULL, 'S2450', 2500.00, 300.00, 360.00, 10.00, '2026-04-09 16:36:05', '2026-05-06 14:39:01', 310.00, 1.50),
(36, 'etiquette 175mm*71mm', NULL, 'S2450', 2500.00, 310.00, 370.00, 10.00, '2026-04-09 16:36:35', '2026-05-06 14:38:54', 320.00, 1.50),
(37, 'etiquette 225*105', NULL, 'S2450', 2500.00, 320.00, 380.00, 10.00, '2026-04-09 16:37:03', '2026-05-06 14:38:48', 330.00, 1.50),
(38, 'etiquette 22mm/60,4mm', NULL, 'S2450', 2500.00, 330.00, 390.00, 10.00, '2026-04-09 16:37:35', '2026-05-06 14:38:31', 340.00, 1.50),
(39, 'etiquette 25*70', NULL, 'S2450', 2500.00, 340.00, 400.00, 10.00, '2026-04-09 16:38:06', '2026-05-06 14:38:39', 350.00, 1.50),
(40, 'etiquette 25mm*55mm', NULL, 'S2450', 2500.00, 350.00, 410.00, 10.00, '2026-04-09 16:38:34', '2026-05-06 14:38:25', 360.00, 1.50),
(41, 'etiquette 26mm*74mm', NULL, 'S2450', 2500.00, 360.00, 420.00, 10.00, '2026-04-09 16:39:00', '2026-05-06 14:38:15', 370.00, 1.30),
(42, 'etiquette 30mm*81mm', NULL, 'S2450', 2500.00, 370.00, 430.00, 10.00, '2026-04-09 16:39:35', '2026-05-06 14:38:04', 380.00, 3.50),
(43, 'CLICHE DATILEN ARDILA 400G', NULL, 'decoupe', 2500.00, 380.00, 440.00, 10.00, '2026-04-09 16:46:30', '2026-05-06 14:37:52', 390.00, 1.50),
(44, 'CLICHE ETIQUETTE MIGRAINE COOL', NULL, 'decoupe', 2500.00, 390.00, 450.00, 10.00, '2026-04-09 16:46:50', '2026-05-06 14:37:44', 400.00, 1.50),
(45, 'CLICHE ETIQUETTE NUTRI CAL', NULL, 'decoupe', 2500.00, 400.00, 460.00, 10.00, '2026-04-09 16:47:13', '2026-05-06 14:37:38', 410.00, 1.50),
(46, 'CLICHE ETIQUETTE PROLIB', NULL, 'decoupe', 2500.00, 410.00, 470.00, 10.00, '2026-04-09 16:47:54', '2026-05-06 14:37:31', 420.00, 1.50),
(47, 'CLICHE ETIQUETTE PROLIB KIDS', NULL, 'decoupe', 2500.00, 420.00, 480.00, 10.00, '2026-04-09 16:48:19', '2026-05-06 14:37:25', 430.00, 1.50),
(48, 'CLICHE ETIQUETTE RONIK DATTES', NULL, 'decoupe', 2500.00, 430.00, 490.00, 10.00, '2026-04-09 16:48:44', '2026-05-06 14:37:18', 440.00, 1.50),
(49, 'CLICHE ETIQUETTE SULFAZINC', NULL, 'decoupe', 2500.00, 440.00, 500.00, 10.00, '2026-04-09 16:49:06', '2026-05-06 14:37:09', 450.00, 1.50),
(50, 'CLICHE ETIQUETTE ZODREX', NULL, 'decoupe', 2500.00, 450.00, 510.00, 10.00, '2026-04-09 16:49:29', '2026-05-06 14:37:04', 460.00, 4.50),
(51, 'DECOUPE ALU LEVOSPASME 160MG LAIZE 166MM A 140 MM', NULL, 'decoupe', 2500.00, 460.00, 520.00, 10.00, '2026-04-09 16:49:57', '2026-05-06 14:29:56', 470.00, 320.00),
(52, 'DECOUPE ALU LEVOSPASME 80MG LAIZE 166 A 140', NULL, 'decoupe', 2500.00, 470.00, 520.00, 10.00, '2026-04-09 16:50:19', '2026-05-06 14:36:48', 480.00, 3.50),
(53, 'DECOUPE ALU SILVER JUS LAIZE 204MM A 166MM', NULL, 'decoupe', 2500.00, 480.00, 520.00, 10.00, '2026-04-09 16:50:39', '2026-05-06 14:36:32', 490.00, 2.50),
(54, 'DECOUPE ALU VIERGE LAIZE 210MM EN LAIZE 103MM +107MM', NULL, 'decoupe', 2500.00, 490.00, 530.00, 10.00, '2026-04-09 16:51:04', '2026-05-06 14:36:16', 500.00, 1.50),
(55, 'DECOUPE ALU VIERGE LAIZE 204MM EN LAIZE 105MM', NULL, 'decoupe', 2500.00, 500.00, 560.00, 10.00, '2026-04-09 16:51:27', '2026-05-06 14:35:58', 510.00, 1.00),
(56, 'DECOUPE ALU VIERGE LAIZE 238MM EN LAIZE 135MM', NULL, 'decoupe', 2500.00, 510.00, 570.00, 10.00, '2026-04-09 16:52:24', '2026-05-06 14:35:40', 520.00, 8.00),
(57, 'MPRESSION + ALUMINIUM paracetamol 1g', NULL, 'decoupe', 2500.00, 520.00, 580.00, 10.00, '2026-04-09 16:52:44', '2026-05-06 14:35:23', 530.00, 7.00),
(58, 'ALUMINIUM + IMPRESSION PARACETAMOL 1G LAIZE 206', NULL, 'decoupe', 2500.00, 530.00, 590.00, 10.00, '2026-04-09 16:53:05', '2026-05-06 14:35:16', 540.00, 6.00),
(59, 'ALUMINIUM + IMPRESSION ALU PHYSIOPHORMINE 850MG LAIZE 216', NULL, 'decoupe', 2500.00, 540.00, 600.00, 10.00, '2026-04-09 16:53:26', '2026-05-06 14:35:32', 550.00, 4.00),
(60, 'ALUMINIUM NON IMPRIME 25 LAIZE 100MM', NULL, 'decoupe', 2500.00, 550.00, 610.00, 10.00, '2026-04-09 16:53:45', '2026-05-06 14:35:08', 560.00, 7.00),
(61, 'ALUMINIUM PLUS IMPRESSION IBUPROFENE 200MG LAIZE 202MM', NULL, 'decoupe', 1500.00, 560.00, 620.00, 10.00, '2026-04-09 16:54:08', '2026-05-06 14:35:03', 570.00, 8.00),
(62, 'ALUMINIUM VIERGE LAIZE 159 MM', NULL, 'decoupe', 2500.00, 570.00, 630.00, 10.00, '2026-04-09 16:54:37', '2026-05-06 14:34:55', 580.00, 6.00),
(63, 'ALUMINIUM + IMPRESSION ZINCOF LAIZE 100MM', NULL, 'decoupe', 2500.00, 580.00, 640.00, 10.00, '2026-04-09 16:55:19', '2026-05-06 14:34:47', 590.00, 3.00),
(64, 'CLICHE ALUMINIUM COLLAGENE PLUS', NULL, 'decoupe', 2500.00, 590.00, 650.00, 10.00, '2026-04-09 16:55:43', '2026-05-06 14:34:39', 600.00, 6.00),
(65, 'CLICHE ALUMINIUM FERTI HER PLUS', NULL, 'decoupe', 2500.00, 600.00, 660.00, 10.00, '2026-04-09 16:56:04', '2026-05-06 14:33:07', 610.00, 7.00),
(66, 'CLICHE ALUMINIUM FERTI HIM PLUS', NULL, 'decoupe', 2500.00, 610.00, 670.00, 10.00, '2026-04-09 16:56:29', '2026-05-06 14:33:18', 620.00, 9.00),
(67, 'CLICHE ALUMINIUM GALACTO PLUS', NULL, 'decoupe', 2500.00, 620.00, 680.00, 10.00, '2026-04-09 16:56:48', '2026-05-06 14:33:28', 630.00, 8.00),
(68, 'CLICHE ALUMINIUM MATERNÉ PLUS', NULL, 'decoupe', 2500.00, 630.00, 690.00, 10.00, '2026-04-09 16:57:11', '2026-05-06 14:33:37', 640.00, 4.00),
(69, 'cliche aluminium Nilodes 150 mg', NULL, 'decoupe', 2500.00, 640.00, 700.00, 10.00, '2026-04-09 16:57:31', '2026-05-06 14:33:48', 650.00, 9.00),
(70, 'CLICHE DIPRONAD', NULL, 'decoupe', 1500.00, 650.00, 710.00, 10.00, '2026-04-09 16:57:50', '2026-05-06 14:33:58', 660.00, 9.00),
(71, 'ALUMINIUM VIERGE LAIZE', 'Kg', 'decoup', 1000.00, 200.00, 250.00, 10.00, '2026-04-12 13:49:42', '2026-05-06 14:34:09', 670.00, 6.00),
(72, 'ALUMINIUM VIERGE LAIZE 01', 'pieces', 'decoup', 200.00, 150.00, 200.00, 10.00, '2026-04-12 13:53:04', '2026-05-06 14:34:18', 680.00, 6.00),
(73, 'ALUMINIUM VIERGE LAIZE 02', 'pieces', 'decoup', 95000.00, 1.00, 1.03, 10.00, '2026-04-12 13:54:06', '2026-05-06 14:34:29', 690.00, 4.00);

-- --------------------------------------------------------

--
-- Table structure for table `settings`
--

CREATE TABLE `settings` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `key` varchar(191) NOT NULL,
  `value` varchar(191) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(191) NOT NULL,
  `email` varchar(191) NOT NULL,
  `password` varchar(191) NOT NULL,
  `role` varchar(191) NOT NULL DEFAULT 'staff',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `created_by` bigint(20) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--


--
-- Indexes for dumped tables
--

--
-- Indexes for table `absences`
--
ALTER TABLE `absences`
  ADD PRIMARY KEY (`id`),
  ADD KEY `absences_employee_id_foreign` (`employee_id`);

--
-- Indexes for table `clients`
--
ALTER TABLE `clients`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `clients_email_unique` (`email`);

--
-- Indexes for table `commands`
--
ALTER TABLE `commands`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `commands_reference_unique` (`reference`),
  ADD KEY `commands_client_id_foreign` (`client_id`),
  ADD KEY `commands_user_id_foreign` (`user_id`);

--
-- Indexes for table `command_product`
--
ALTER TABLE `command_product`
  ADD PRIMARY KEY (`id`),
  ADD KEY `command_product_command_id_foreign` (`command_id`),
  ADD KEY `command_product_product_id_foreign` (`product_id`);

--
-- Indexes for table `employees`
--
ALTER TABLE `employees`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `employees_email_unique` (`email`);

--
-- Indexes for table `factures`
--
ALTER TABLE `factures`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `factures_reference_unique` (`reference`),
  ADD KEY `factures_client_id_foreign` (`client_id`),
  ADD KEY `factures_user_id_foreign` (`user_id`);

--
-- Indexes for table `facture_commands`
--
ALTER TABLE `facture_commands`
  ADD PRIMARY KEY (`id`),
  ADD KEY `facture_commands_facture_id_foreign` (`facture_id`),
  ADD KEY `facture_commands_command_id_foreign` (`command_id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `overtimes`
--
ALTER TABLE `overtimes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `overtimes_employee_id_foreign` (`employee_id`);

--
-- Indexes for table `password_resets`
--
ALTER TABLE `password_resets`
  ADD KEY `password_resets_email_index` (`email`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `payments_facture_id_foreign` (`facture_id`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `settings`
--
ALTER TABLE `settings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `settings_key_unique` (`key`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`),
  ADD KEY `users_created_by_foreign` (`created_by`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `absences`
--
ALTER TABLE `absences`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=46;

--
-- AUTO_INCREMENT for table `clients`
--
ALTER TABLE `clients`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `commands`
--
ALTER TABLE `commands`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=77;

--
-- AUTO_INCREMENT for table `command_product`
--
ALTER TABLE `command_product`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=86;

--
-- AUTO_INCREMENT for table `employees`
--
ALTER TABLE `employees`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `factures`
--
ALTER TABLE `factures`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=74;

--
-- AUTO_INCREMENT for table `facture_commands`
--
ALTER TABLE `facture_commands`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=74;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT for table `overtimes`
--
ALTER TABLE `overtimes`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=198;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=75;

--
-- AUTO_INCREMENT for table `settings`
--
ALTER TABLE `settings`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `absences`
--
ALTER TABLE `absences`
  ADD CONSTRAINT `absences_employee_id_foreign` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `commands`
--
ALTER TABLE `commands`
  ADD CONSTRAINT `commands_client_id_foreign` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `commands_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `command_product`
--
ALTER TABLE `command_product`
  ADD CONSTRAINT `command_product_command_id_foreign` FOREIGN KEY (`command_id`) REFERENCES `commands` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `command_product_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `factures`
--
ALTER TABLE `factures`
  ADD CONSTRAINT `factures_client_id_foreign` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `factures_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `facture_commands`
--
ALTER TABLE `facture_commands`
  ADD CONSTRAINT `facture_commands_command_id_foreign` FOREIGN KEY (`command_id`) REFERENCES `commands` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `facture_commands_facture_id_foreign` FOREIGN KEY (`facture_id`) REFERENCES `factures` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `overtimes`
--
ALTER TABLE `overtimes`
  ADD CONSTRAINT `overtimes_employee_id_foreign` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_facture_id_foreign` FOREIGN KEY (`facture_id`) REFERENCES `factures` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
