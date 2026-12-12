// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import { APIPromise } from '../../../../core/api-promise';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

export class BaseLatest extends APIResource {
  static override readonly _key: readonly ['magicTransit', 'connectors', 'snapshots', 'latest'] =
    Object.freeze(['magicTransit', 'connectors', 'snapshots', 'latest'] as const);

  /**
   * Gets latest Magic WAN Connector Telemetry Snapshots
   *
   * @example
   * ```ts
   * const latests =
   *   await client.magicTransit.connectors.snapshots.latest.list(
   *     'connector_id',
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  list(
    connectorID: string,
    params: LatestListParams,
    options?: RequestOptions,
  ): APIPromise<LatestListResponse> {
    const { account_id } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/magic/connectors/${connectorID}/telemetry/snapshots/latest`,
        options,
      ) as APIPromise<{ result: LatestListResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Latest extends BaseLatest {}

export interface LatestListResponse {
  count: number;

  items: Array<LatestListResponse.Item>;
}

export namespace LatestListResponse {
  /**
   * Snapshot
   */
  export interface Item {
    /**
     * Count of failures to reclaim space
     */
    count_reclaim_failures: number;

    /**
     * Count of reclaimed paths
     */
    count_reclaimed_paths: number;

    /**
     * Count of failed snapshot recordings
     */
    count_record_failed: number;

    /**
     * Count of failed snapshot transmissions
     */
    count_transmit_failures: number;

    /**
     * Time the Snapshot was recorded (seconds since the Unix epoch)
     */
    t: number;

    /**
     * Version
     */
    v: string;

    bonds?: Array<Item.Bond>;

    /**
     * Count of processors/cores
     */
    cpu_count?: number;

    /**
     * Percentage of time over a 10 second window that tasks were stalled
     */
    cpu_pressure_10s?: number;

    /**
     * Percentage of time over a 5 minute window that tasks were stalled
     */
    cpu_pressure_300s?: number;

    /**
     * Percentage of time over a 1 minute window that tasks were stalled
     */
    cpu_pressure_60s?: number;

    /**
     * Total stall time (microseconds)
     */
    cpu_pressure_total_us?: number;

    /**
     * Time spent running a virtual CPU or guest OS (milliseconds)
     */
    cpu_time_guest_ms?: number;

    /**
     * Time spent running a niced guest (milliseconds)
     */
    cpu_time_guest_nice_ms?: number;

    /**
     * Time spent in idle state (milliseconds)
     */
    cpu_time_idle_ms?: number;

    /**
     * Time spent wait for I/O to complete (milliseconds)
     */
    cpu_time_iowait_ms?: number;

    /**
     * Time spent servicing interrupts (milliseconds)
     */
    cpu_time_irq_ms?: number;

    /**
     * Time spent in low-priority user mode (milliseconds)
     */
    cpu_time_nice_ms?: number;

    /**
     * Time spent servicing softirqs (milliseconds)
     */
    cpu_time_softirq_ms?: number;

    /**
     * Time stolen (milliseconds)
     */
    cpu_time_steal_ms?: number;

    /**
     * Time spent in system mode (milliseconds)
     */
    cpu_time_system_ms?: number;

    /**
     * Time spent in user mode (milliseconds)
     */
    cpu_time_user_ms?: number;

    /**
     * Number of network operations applied during state transition
     */
    delta?: number;

    dhcp_leases?: Array<Item.DHCPLease>;

    disks?: Array<Item.Disk>;

    /**
     * Simulated number of network operations applied during state transition
     */
    epsilon?: number;

    /**
     * Name of high availability state
     */
    ha_state?: string;

    /**
     * Numeric value associated with high availability state (0 = disabled, 1 = active,
     * 2 = standby, 3 = stopped, 4 = fault)
     */
    ha_value?: number;

    interfaces?: Array<Item.Interface>;

    /**
     * Percentage of time over a 10 second window that all tasks were stalled
     */
    io_pressure_full_10s?: number;

    /**
     * Percentage of time over a 5 minute window that all tasks were stalled
     */
    io_pressure_full_300s?: number;

    /**
     * Percentage of time over a 1 minute window that all tasks were stalled
     */
    io_pressure_full_60s?: number;

    /**
     * Total stall time (microseconds)
     */
    io_pressure_full_total_us?: number;

    /**
     * Percentage of time over a 10 second window that some tasks were stalled
     */
    io_pressure_some_10s?: number;

    /**
     * Percentage of time over a 3 minute window that some tasks were stalled
     */
    io_pressure_some_300s?: number;

    /**
     * Percentage of time over a 1 minute window that some tasks were stalled
     */
    io_pressure_some_60s?: number;

    /**
     * Total stall time (microseconds)
     */
    io_pressure_some_total_us?: number;

    /**
     * Boot time (seconds since Unix epoch)
     */
    kernel_btime?: number;

    /**
     * Number of context switches that the system underwent
     */
    kernel_ctxt?: number;

    /**
     * Number of forks since boot
     */
    kernel_processes?: number;

    /**
     * Number of processes blocked waiting for I/O
     */
    kernel_processes_blocked?: number;

    /**
     * Number of processes in runnable state
     */
    kernel_processes_running?: number;

    /**
     * The fifteen-minute load average
     */
    load_average_15m?: number;

    /**
     * The one-minute load average
     */
    load_average_1m?: number;

    /**
     * The five-minute load average
     */
    load_average_5m?: number;

    /**
     * Number of currently runnable kernel scheduling entities
     */
    load_average_cur?: number;

    /**
     * Number of kernel scheduling entities that currently exist on the system
     */
    load_average_max?: number;

    /**
     * Memory that has been used more recently
     */
    memory_active_bytes?: number;

    /**
     * Non-file backed huge pages mapped into user-space page tables
     */
    memory_anon_hugepages_bytes?: number;

    /**
     * Non-file backed pages mapped into user-space page tables
     */
    memory_anon_pages_bytes?: number;

    /**
     * Estimate of how much memory is available for starting new applications
     */
    memory_available_bytes?: number;

    /**
     * Memory used for block device bounce buffers
     */
    memory_bounce_bytes?: number;

    /**
     * Relatively temporary storage for raw disk blocks
     */
    memory_buffers_bytes?: number;

    /**
     * In-memory cache for files read from the disk
     */
    memory_cached_bytes?: number;

    /**
     * Free CMA (Contiguous Memory Allocator) pages
     */
    memory_cma_free_bytes?: number;

    /**
     * Total CMA (Contiguous Memory Allocator) pages
     */
    memory_cma_total_bytes?: number;

    /**
     * Total amount of memory currently available to be allocated on the system
     */
    memory_commit_limit_bytes?: number;

    /**
     * Amount of memory presently allocated on the system
     */
    memory_committed_as_bytes?: number;

    /**
     * Memory which is waiting to get written back to the disk
     */
    memory_dirty_bytes?: number;

    /**
     * The sum of LowFree and HighFree
     */
    memory_free_bytes?: number;

    /**
     * Amount of free highmem
     */
    memory_high_free_bytes?: number;

    /**
     * Total amount of highmem
     */
    memory_high_total_bytes?: number;

    /**
     * The number of huge pages in the pool that are not yet allocated
     */
    memory_hugepages_free?: number;

    /**
     * Number of huge pages for which a commitment has been made, but no allocation has
     * yet been made
     */
    memory_hugepages_rsvd?: number;

    /**
     * Number of huge pages in the pool above the threshold
     */
    memory_hugepages_surp?: number;

    /**
     * The size of the pool of huge pages
     */
    memory_hugepages_total?: number;

    /**
     * The size of huge pages
     */
    memory_hugepagesize_bytes?: number;

    /**
     * Memory which has been less recently used
     */
    memory_inactive_bytes?: number;

    /**
     * Kernel allocations that the kernel will attempt to reclaim under memory pressure
     */
    memory_k_reclaimable_bytes?: number;

    /**
     * Amount of memory allocated to kernel stacks
     */
    memory_kernel_stack_bytes?: number;

    /**
     * Amount of free lowmem
     */
    memory_low_free_bytes?: number;

    /**
     * Total amount of lowmem
     */
    memory_low_total_bytes?: number;

    /**
     * Files which have been mapped into memory
     */
    memory_mapped_bytes?: number;

    /**
     * Amount of memory dedicated to the lowest level of page tables
     */
    memory_page_tables_bytes?: number;

    /**
     * Memory allocated to the per-cpu alloctor used to back per-cpu allocations
     */
    memory_per_cpu_bytes?: number;

    /**
     * Percentage of time over a 10 second window that all tasks were stalled
     */
    memory_pressure_full_10s?: number;

    /**
     * Percentage of time over a 5 minute window that all tasks were stalled
     */
    memory_pressure_full_300s?: number;

    /**
     * Percentage of time over a 1 minute window that all tasks were stalled
     */
    memory_pressure_full_60s?: number;

    /**
     * Total stall time (microseconds)
     */
    memory_pressure_full_total_us?: number;

    /**
     * Percentage of time over a 10 second window that some tasks were stalled
     */
    memory_pressure_some_10s?: number;

    /**
     * Percentage of time over a 5 minute window that some tasks were stalled
     */
    memory_pressure_some_300s?: number;

    /**
     * Percentage of time over a 1 minute window that some tasks were stalled
     */
    memory_pressure_some_60s?: number;

    /**
     * Total stall time (microseconds)
     */
    memory_pressure_some_total_us?: number;

    /**
     * Part of slab that can be reclaimed on memory pressure
     */
    memory_s_reclaimable_bytes?: number;

    /**
     * Part of slab that cannot be reclaimed on memory pressure
     */
    memory_s_unreclaim_bytes?: number;

    /**
     * Amount of memory dedicated to the lowest level of page tables
     */
    memory_secondary_page_tables_bytes?: number;

    /**
     * Amount of memory consumed by tmpfs
     */
    memory_shmem_bytes?: number;

    /**
     * Memory used by shmem and tmpfs, allocated with huge pages
     */
    memory_shmem_hugepages_bytes?: number;

    /**
     * Shared memory mapped into user space with huge pages
     */
    memory_shmem_pmd_mapped_bytes?: number;

    /**
     * In-kernel data structures cache
     */
    memory_slab_bytes?: number;

    /**
     * Memory swapped out and back in while still in swap file
     */
    memory_swap_cached_bytes?: number;

    /**
     * Amount of swap space that is currently unused
     */
    memory_swap_free_bytes?: number;

    /**
     * Total amount of swap space available
     */
    memory_swap_total_bytes?: number;

    /**
     * Total usable RAM
     */
    memory_total_bytes?: number;

    /**
     * Largest contiguous block of vmalloc area which is free
     */
    memory_vmalloc_chunk_bytes?: number;

    /**
     * Total size of vmalloc memory area
     */
    memory_vmalloc_total_bytes?: number;

    /**
     * Amount of vmalloc area which is used
     */
    memory_vmalloc_used_bytes?: number;

    /**
     * Memory which is actively being written back to the disk
     */
    memory_writeback_bytes?: number;

    /**
     * Memory used by FUSE for temporary writeback buffers
     */
    memory_writeback_tmp_bytes?: number;

    /**
     * Memory consumed by the zswap backend, compressed
     */
    memory_z_swap_bytes?: number;

    /**
     * Amount of anonymous memory stored in zswap, uncompressed
     */
    memory_z_swapped_bytes?: number;

    mounts?: Array<Item.Mount>;

    netdevs?: Array<Item.Netdev>;

    /**
     * Platform identifier
     */
    platform?: string;

    qdiscs?: Array<Item.Qdisc>;

    routes?: Array<Item.Route>;

    /**
     * Site identifier
     */
    site_id?: string;

    /**
     * Number of ICMP Address Mask Reply messages received
     */
    snmp_icmp_in_addr_mask_reps?: number;

    /**
     * Number of ICMP Address Mask Request messages received
     */
    snmp_icmp_in_addr_masks?: number;

    /**
     * Number of ICMP messages received with bad checksums
     */
    snmp_icmp_in_csum_errors?: number;

    /**
     * Number of ICMP Destination Unreachable messages received
     */
    snmp_icmp_in_dest_unreachs?: number;

    /**
     * Number of ICMP Echo Reply messages received
     */
    snmp_icmp_in_echo_reps?: number;

    /**
     * Number of ICMP Echo (request) messages received
     */
    snmp_icmp_in_echos?: number;

    /**
     * Number of ICMP messages received with ICMP-specific errors
     */
    snmp_icmp_in_errors?: number;

    /**
     * Number of ICMP messages received
     */
    snmp_icmp_in_msgs?: number;

    /**
     * Number of ICMP Parameter Problem messages received
     */
    snmp_icmp_in_parm_probs?: number;

    /**
     * Number of ICMP Redirect messages received
     */
    snmp_icmp_in_redirects?: number;

    /**
     * Number of ICMP Source Quench messages received
     */
    snmp_icmp_in_src_quenchs?: number;

    /**
     * Number of ICMP Time Exceeded messages received
     */
    snmp_icmp_in_time_excds?: number;

    /**
     * Number of ICMP Address Mask Request messages received
     */
    snmp_icmp_in_timestamp_reps?: number;

    /**
     * Number of ICMP Timestamp (request) messages received
     */
    snmp_icmp_in_timestamps?: number;

    /**
     * Number of ICMP Address Mask Reply messages sent
     */
    snmp_icmp_out_addr_mask_reps?: number;

    /**
     * Number of ICMP Address Mask Request messages sent
     */
    snmp_icmp_out_addr_masks?: number;

    /**
     * Number of ICMP Destination Unreachable messages sent
     */
    snmp_icmp_out_dest_unreachs?: number;

    /**
     * Number of ICMP Echo Reply messages sent
     */
    snmp_icmp_out_echo_reps?: number;

    /**
     * Number of ICMP Echo (request) messages sent
     */
    snmp_icmp_out_echos?: number;

    /**
     * Number of ICMP messages which this entity did not send due to ICMP-specific
     * errors
     */
    snmp_icmp_out_errors?: number;

    /**
     * Number of ICMP messages attempted to send
     */
    snmp_icmp_out_msgs?: number;

    /**
     * Number of ICMP Parameter Problem messages sent
     */
    snmp_icmp_out_parm_probs?: number;

    /**
     * Number of ICMP Redirect messages sent
     */
    snmp_icmp_out_redirects?: number;

    /**
     * Number of ICMP Source Quench messages sent
     */
    snmp_icmp_out_src_quenchs?: number;

    /**
     * Number of ICMP Time Exceeded messages sent
     */
    snmp_icmp_out_time_excds?: number;

    /**
     * Number of ICMP Timestamp Reply messages sent
     */
    snmp_icmp_out_timestamp_reps?: number;

    /**
     * Number of ICMP Timestamp (request) messages sent
     */
    snmp_icmp_out_timestamps?: number;

    /**
     * Default value of the Time-To-Live field of the IP header
     */
    snmp_ip_default_ttl?: number;

    /**
     * Number of datagrams forwarded to their final destination
     */
    snmp_ip_forw_datagrams?: number;

    /**
     * Set when acting as an IP gateway
     */
    snmp_ip_forwarding_enabled?: boolean;

    /**
     * Number of datagrams generated by fragmentation
     */
    snmp_ip_frag_creates?: number;

    /**
     * Number of datagrams discarded because fragmentation failed
     */
    snmp_ip_frag_fails?: number;

    /**
     * Number of datagrams successfully fragmented
     */
    snmp_ip_frag_oks?: number;

    /**
     * Number of input datagrams discarded due to errors in the IP address
     */
    snmp_ip_in_addr_errors?: number;

    /**
     * Number of input datagrams successfully delivered to IP user-protocols
     */
    snmp_ip_in_delivers?: number;

    /**
     * Number of input datagrams otherwise discarded
     */
    snmp_ip_in_discards?: number;

    /**
     * Number of input datagrams discarded due to errors in the IP header
     */
    snmp_ip_in_hdr_errors?: number;

    /**
     * Number of input datagrams received from interfaces
     */
    snmp_ip_in_receives?: number;

    /**
     * Number of input datagrams discarded due unknown or unsupported protocol
     */
    snmp_ip_in_unknown_protos?: number;

    /**
     * Number of output datagrams otherwise discarded
     */
    snmp_ip_out_discards?: number;

    /**
     * Number of output datagrams discarded because no route matched
     */
    snmp_ip_out_no_routes?: number;

    /**
     * Number of datagrams supplied for transmission
     */
    snmp_ip_out_requests?: number;

    /**
     * Number of failures detected by the reassembly algorithm
     */
    snmp_ip_reasm_fails?: number;

    /**
     * Number of datagrams successfully reassembled
     */
    snmp_ip_reasm_oks?: number;

    /**
     * Number of fragments received which needed to be reassembled
     */
    snmp_ip_reasm_reqds?: number;

    /**
     * Number of seconds fragments are held while awaiting reassembly
     */
    snmp_ip_reasm_timeout?: number;

    /**
     * Number of times TCP transitions to SYN-SENT from CLOSED
     */
    snmp_tcp_active_opens?: number;

    /**
     * Number of times TCP transitions to CLOSED from SYN-SENT or SYN-RCVD, plus
     * transitions to LISTEN from SYN-RCVD
     */
    snmp_tcp_attempt_fails?: number;

    /**
     * Number of TCP connections in ESTABLISHED or CLOSE-WAIT
     */
    snmp_tcp_curr_estab?: number;

    /**
     * Number of times TCP transitions to CLOSED from ESTABLISHED or CLOSE-WAIT
     */
    snmp_tcp_estab_resets?: number;

    /**
     * Number of TCP segments received with checksum errors
     */
    snmp_tcp_in_csum_errors?: number;

    /**
     * Number of TCP segments received in error
     */
    snmp_tcp_in_errs?: number;

    /**
     * Number of TCP segments received
     */
    snmp_tcp_in_segs?: number;

    /**
     * Limit on the total number of TCP connections
     */
    snmp_tcp_max_conn?: number;

    /**
     * Number of TCP segments sent with RST flag
     */
    snmp_tcp_out_rsts?: number;

    /**
     * Number of TCP segments sent
     */
    snmp_tcp_out_segs?: number;

    /**
     * Number of times TCP transitions to SYN-RCVD from LISTEN
     */
    snmp_tcp_passive_opens?: number;

    /**
     * Number of TCP segments retransmitted
     */
    snmp_tcp_retrans_segs?: number;

    /**
     * Maximum value permitted by a TCP implementation for the retransmission timeout
     * (milliseconds)
     */
    snmp_tcp_rto_max?: number;

    /**
     * Minimum value permitted by a TCP implementation for the retransmission timeout
     * (milliseconds)
     */
    snmp_tcp_rto_min?: number;

    /**
     * Number of UDP datagrams delivered to UDP applications
     */
    snmp_udp_in_datagrams?: number;

    /**
     * Number of UDP datagrams failed to be delivered for reasons other than lack of
     * application at the destination port
     */
    snmp_udp_in_errors?: number;

    /**
     * Number of UDP datagrams received for which there was not application at the
     * destination port
     */
    snmp_udp_no_ports?: number;

    /**
     * Number of UDP datagrams sent
     */
    snmp_udp_out_datagrams?: number;

    /**
     * Boottime of the system (seconds since the Unix epoch)
     */
    system_boot_time_s?: number;

    thermals?: Array<Item.Thermal>;

    tunnels?: Array<Item.Tunnel>;

    /**
     * Sum of how much time each core has spent idle
     */
    uptime_idle_ms?: number;

    /**
     * Uptime of the system, including time spent in suspend
     */
    uptime_total_ms?: number;
  }

  export namespace Item {
    /**
     * Snapshot Bond
     */
    export interface Bond {
      /**
       * Name of the network interface
       */
      name: string;

      /**
       * Current status of the network interface
       */
      status: string;
    }

    /**
     * Snapshot DHCP lease
     */
    export interface DHCPLease {
      /**
       * Client ID of the device the IP Address was leased to
       */
      client_id: string;

      /**
       * Expiry time of the DHCP lease (seconds since the Unix epoch)
       */
      expiry_time: number;

      /**
       * Hostname of the device the IP Address was leased to
       */
      hostname: string;

      /**
       * Name of the network interface
       */
      interface_name: string;

      /**
       * IP Address that was leased
       */
      ip_address: string;

      /**
       * MAC Address of the device the IP Address was leased to
       */
      mac_address: string;
    }

    /**
     * Snapshot Disk
     */
    export interface Disk {
      /**
       * I/Os currently in progress
       */
      in_progress: number;

      /**
       * Device major number
       */
      major: number;

      /**
       * Reads merged
       */
      merged: number;

      /**
       * Device minor number
       */
      minor: number;

      /**
       * Device name
       */
      name: string;

      /**
       * Reads completed successfully
       */
      reads: number;

      /**
       * Sectors read successfully
       */
      sectors_read: number;

      /**
       * Sectors written successfully
       */
      sectors_written: number;

      /**
       * Time spent doing I/Os (milliseconds)
       */
      time_in_progress_ms: number;

      /**
       * Time spent reading (milliseconds)
       */
      time_reading_ms: number;

      /**
       * Time spent writing (milliseconds)
       */
      time_writing_ms: number;

      /**
       * Weighted time spent doing I/Os (milliseconds)
       */
      weighted_time_in_progress_ms: number;

      /**
       * Writes completed
       */
      writes: number;

      /**
       * Writes merged
       */
      writes_merged: number;

      /**
       * Discards completed successfully
       */
      discards?: number;

      /**
       * Discards merged
       */
      discards_merged?: number;

      /**
       * Flushes completed successfully
       */
      flushes?: number;

      /**
       * Sectors discarded
       */
      sectors_discarded?: number;

      /**
       * Time spent discarding (milliseconds)
       */
      time_discarding_ms?: number;

      /**
       * Time spent flushing (milliseconds)
       */
      time_flushing_ms?: number;
    }

    /**
     * Snapshot Interface
     */
    export interface Interface {
      /**
       * Name of the network interface
       */
      name: string;

      /**
       * UP/DOWN state of the network interface
       */
      operstate: string;

      /**
       * Comma-separated list of reasons for health score
       */
      health_reason?: string;

      /**
       * Aggregate health score (0-100)
       */
      health_score?: number;

      ip_addresses?: Array<Interface.IPAddress>;

      /**
       * Speed of the network interface (bits per second)
       */
      speed?: number;
    }

    export namespace Interface {
      /**
       * Snapshot Interface Address
       */
      export interface IPAddress {
        /**
         * Name of the network interface
         */
        interface_name: string;

        /**
         * IP address of the network interface
         */
        ip_address: string;
      }
    }

    /**
     * Snapshot Mount
     */
    export interface Mount {
      /**
       * File system on disk (EXT4, NTFS, etc.)
       */
      file_system: string;

      /**
       * Kind of disk (HDD, SSD, etc.)
       */
      kind: string;

      /**
       * Path where disk is mounted
       */
      mount_point: string;

      /**
       * Name of the disk mount
       */
      name: string;

      /**
       * Available disk size (bytes)
       */
      available_bytes?: number;

      /**
       * Available inodes on filesystem
       */
      available_inodes?: number;

      /**
       * Determines whether the disk is read-only
       */
      is_read_only?: boolean;

      /**
       * Determines whether the disk is removable
       */
      is_removable?: boolean;

      /**
       * Total disk size (bytes)
       */
      total_bytes?: number;

      /**
       * Total inodes on filesystem
       */
      total_inodes?: number;
    }

    /**
     * Snapshot Netdev
     */
    export interface Netdev {
      /**
       * Name of the network device
       */
      name: string;

      /**
       * Total bytes received
       */
      recv_bytes: number;

      /**
       * Compressed packets received
       */
      recv_compressed: number;

      /**
       * Packets dropped
       */
      recv_drop: number;

      /**
       * Bad packets received
       */
      recv_errs: number;

      /**
       * FIFO overruns
       */
      recv_fifo: number;

      /**
       * Frame alignment errors
       */
      recv_frame: number;

      /**
       * Multicast packets received
       */
      recv_multicast: number;

      /**
       * Total packets received
       */
      recv_packets: number;

      /**
       * Total bytes transmitted
       */
      sent_bytes: number;

      /**
       * Number of packets not sent due to carrier errors
       */
      sent_carrier: number;

      /**
       * Number of collisions
       */
      sent_colls: number;

      /**
       * Number of compressed packets transmitted
       */
      sent_compressed: number;

      /**
       * Number of packets dropped during transmission
       */
      sent_drop: number;

      /**
       * Number of transmission errors
       */
      sent_errs: number;

      /**
       * FIFO overruns
       */
      sent_fifo: number;

      /**
       * Total packets transmitted
       */
      sent_packets: number;
    }

    /**
     * Snapshot Qdisc
     */
    export interface Qdisc {
      /**
       * Bytes currently queued
       */
      backlog: number;

      /**
       * Total bytes sent
       */
      bytes: number;

      /**
       * Interface the qdisc is attached to
       */
      dev: string;

      /**
       * Total packets dropped
       */
      drops: number;

      /**
       * Qdisc handle
       */
      handle: string;

      /**
       * Kind of qdisc
       */
      kind: string;

      /**
       * Total times the qdisc was over its limit
       */
      overlimits: number;

      /**
       * Total packets sent
       */
      packets: number;

      /**
       * Packets currently queued
       */
      qlen: number;

      /**
       * Total packets requeued
       */
      requeues: number;

      /**
       * Snapshot Qdisc CAKE
       */
      cake_stats?: Qdisc.CakeStats;

      /**
       * Parent class handle (absent when root)
       */
      parent?: string;

      /**
       * Set when attached at the root of the interface
       */
      root?: boolean;
    }

    export namespace Qdisc {
      /**
       * Snapshot Qdisc CAKE
       */
      export interface CakeStats {
        /**
         * Average offset of the network header within packets (bytes)
         */
        avg_hdr_offset: number;

        /**
         * Estimated link capacity (bytes per second)
         */
        capacity_estimate: number;

        /**
         * Largest overhead-adjusted packet seen (bytes)
         */
        max_adj_size: number;

        /**
         * Largest network-layer packet seen (bytes)
         */
        max_network_size: number;

        /**
         * Memory limit for queued packets (bytes)
         */
        memory_limit: number;

        /**
         * Peak memory used by queued packets (bytes)
         */
        memory_used: number;

        /**
         * Smallest overhead-adjusted packet seen (bytes, 65535 until the first packet
         * after creation or an overhead change)
         */
        min_adj_size: number;

        /**
         * Smallest network-layer packet seen (bytes, 65535 until the first packet after
         * creation or an overhead change)
         */
        min_network_size: number;

        /**
         * Snapshot Qdisc CAKE Options
         */
        options: CakeStats.Options;

        tins: Array<CakeStats.Tin>;
      }

      export namespace CakeStats {
        /**
         * Snapshot Qdisc CAKE Options
         */
        export interface Options {
          /**
           * ACK filter mode
           */
          ack_filter: string;

          /**
           * Shaped rate (bytes per second, 0 when unlimited)
           */
          bandwidth: number;

          /**
           * Diffserv mode
           */
          diffserv: string;

          /**
           * Flow isolation mode
           */
          flowmode: string;

          /**
           * Firewall mark mask used to select a tin
           */
          fwmark: string;

          /**
           * Set when shaping in ingress mode
           */
          ingress: boolean;

          /**
           * Set when flow isolation uses post-NAT addresses
           */
          nat: boolean;

          /**
           * Per-packet overhead compensation (bytes)
           */
          overhead: number;

          /**
           * Set when no overhead compensation is applied
           */
          raw: boolean;

          /**
           * Expected round-trip time (microseconds)
           */
          rtt: number;

          /**
           * Set when GSO super-packets are split
           */
          split_gso: boolean;

          /**
           * Set when DSCP markings are cleared on egress
           */
          wash: boolean;

          /**
           * ATM cell compensation mode (absent when raw without ATM or PTM compensation)
           */
          atm?: string;

          /**
           * Automatic rate estimation mode (absent when disabled)
           */
          autorate?: string;

          /**
           * Configured memory limit for queued packets (bytes, absent when unset)
           */
          memlimit?: number;

          /**
           * Minimum packet size (bytes, absent when unset)
           */
          mpu?: number;
        }

        /**
         * Snapshot Qdisc CAKE Tin
         */
        export interface Tin {
          /**
           * Total ACKs dropped by the ACK filter
           */
          ack_drops: number;

          /**
           * Average queueing delay (microseconds)
           */
          avg_delay_us: number;

          /**
           * Bytes currently queued
           */
          backlog_bytes: number;

          /**
           * Minimum queueing delay (microseconds)
           */
          base_delay_us: number;

          /**
           * Current number of bulk flows
           */
          bulk_flows: number;

          /**
           * Total packets dropped
           */
          drops: number;

          /**
           * Total packets marked with ECN Congestion Experienced
           */
          ecn_mark: number;

          /**
           * Bytes each flow may send per scheduling round
           */
          flow_quantum: number;

          /**
           * AQM interval (microseconds)
           */
          interval_us: number;

          /**
           * Largest packet seen (bytes)
           */
          max_pkt_len: number;

          /**
           * Peak queueing delay (microseconds)
           */
          peak_delay_us: number;

          /**
           * Total bytes sent
           */
          sent_bytes: number;

          /**
           * Total packets sent
           */
          sent_packets: number;

          /**
           * Current number of sparse flows
           */
          sparse_flows: number;

          /**
           * Target queueing delay (microseconds)
           */
          target_us: number;

          /**
           * Rate above which the tin yields to lower-priority tins (bytes per second)
           */
          threshold_rate: number;

          /**
           * Current number of unresponsive flows
           */
          unresponsive_flows: number;

          /**
           * Total flow hash collisions
           */
          way_collisions: number;

          /**
           * Total flow hash lookups resolved by set-associative probing
           */
          way_indirect_hits: number;

          /**
           * Total flow hash lookups that allocated a new queue
           */
          way_misses: number;
        }
      }
    }

    /**
     * Snapshot Route
     */
    export interface Route {
      /**
       * Route destination as default or an IPv4 CIDR
       */
      destination: string;

      /**
       * Interface used by the next hop
       */
      interface_name: string;

      /**
       * Routing decision type: tunnel, breakout, or lan
       */
      kind: string;

      /**
       * Route metric; lower metrics are preferred
       */
      metric: number;

      /**
       * Gateway address for the next hop
       */
      gateway?: string;

      /**
       * Relative weight within an equal-cost route
       */
      weight?: number;
    }

    /**
     * Snapshot Thermal
     */
    export interface Thermal {
      /**
       * Sensor identifier for the component
       */
      label: string;

      /**
       * Critical failure temperature of the component (degrees Celsius)
       */
      critical_celcius?: number;

      /**
       * Current temperature of the component (degrees Celsius)
       */
      current_celcius?: number;

      /**
       * Maximum temperature of the component (degrees Celsius)
       */
      max_celcius?: number;
    }

    /**
     * Snapshot Tunnels
     */
    export interface Tunnel {
      /**
       * Name of tunnel health state (unknown, healthy, degraded, down)
       */
      health_state: string;

      /**
       * Numeric value associated with tunnel state (0 = unknown, 1 = healthy, 2 =
       * degraded, 3 = down)
       */
      health_value: number;

      /**
       * The tunnel interface name (i.e. xfrm1, xfrm3.99, etc.)
       */
      interface_name: string;

      /**
       * Tunnel identifier
       */
      tunnel_id: string;

      /**
       * Tunnel round-trip latency variation in milliseconds
       */
      jitter_ms?: number;

      /**
       * 50th percentile tunnel round-trip latency in milliseconds
       */
      latency_ms?: number;

      /**
       * Public socket address returned by the NAT detector
       */
      natd_result?: string;

      /**
       * Numeric NAT detector state (0 = detected, 1 = missing result, 2 = stale result)
       */
      natd_state?: number;

      /**
       * Target socket address probed by the NAT detector, using the detector source port
       */
      natd_target?: string;

      /**
       * MTU as measured between the two ends of the tunnel
       */
      probed_mtu?: number;

      /**
       * Number of recent healthy pings for this tunnel
       */
      recent_healthy_pings?: number;

      /**
       * Number of recent unhealthy pings for this tunnel
       */
      recent_unhealthy_pings?: number;
    }
  }
}

export interface LatestListParams {
  /**
   * Account identifier
   */
  account_id: string;
}

export declare namespace Latest {
  export { type LatestListResponse as LatestListResponse, type LatestListParams as LatestListParams };
}
