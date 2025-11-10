

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

const UserAgreementScreen = () => {
  const router = useRouter();

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航 */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={handleBackPress}
          activeOpacity={0.7}
        >
          <FontAwesome6 name="arrow-left" size={16} color="rgba(55, 67, 106, 0.6)" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>用户协议</Text>
      </View>

      {/* 主要内容区域 */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.agreementContainer}>
          {/* 生效日期 */}
          <View style={styles.effectiveDateContainer}>
            <Text style={styles.effectiveDateText}>生效日期：2024年1月1日</Text>
            <Text style={styles.effectiveDateText}>更新日期：2024年1月1日</Text>
          </View>

          {/* 第一条：服务条款的确认和接纳 */}
          <View style={styles.contentSection}>
            <Text style={styles.sectionTitle}>第一条 服务条款的确认和接纳</Text>
            <Text style={styles.sectionText}>
              1.1 创视剪（以下简称"本应用"）是一款为用户提供视频提取、智能剪辑、爆款分析等服务的移动端应用程序。
            </Text>
            <Text style={styles.sectionText}>
              1.2 本协议是您与创视剪之间关于使用本应用服务所订立的协议。
            </Text>
            <Text style={styles.sectionText}>
              1.3 当您点击"同意"按钮或开始使用本应用服务时，即表示您已经阅读、理解并同意接受本协议的全部条款。
            </Text>
          </View>

          {/* 第二条：服务简介 */}
          <View style={styles.contentSection}>
            <Text style={styles.sectionTitle}>第二条 服务简介</Text>
            <Text style={styles.sectionText}>2.1 本应用为用户提供以下主要服务：</Text>
            <View style={styles.listContainer}>
              <Text style={styles.listItem}>• 视频链接提取：支持解析主流短视频平台的视频链接</Text>
              <Text style={styles.listItem}>• 爆款视频分析：智能分析热门视频的标题、文案、结构等</Text>
              <Text style={styles.listItem}>• 视频剪辑工具：提供基础剪辑、字幕编辑、音乐添加等功能</Text>
              <Text style={styles.listItem}>• 文案创作助手：AI生成标题、文案模板、关键词推荐</Text>
              <Text style={styles.listItem}>• 作品管理：草稿保存、作品导出、历史记录管理</Text>
            </View>
            <Text style={styles.sectionText}>
              2.2 本应用的服务内容可能会根据技术发展和用户需求进行调整和更新。
            </Text>
          </View>

          {/* 第三条：用户账号 */}
          <View style={styles.contentSection}>
            <Text style={styles.sectionTitle}>第三条 用户账号</Text>
            <Text style={styles.sectionText}>
              3.1 用户需要注册账号才能使用本应用的完整功能。
            </Text>
            <Text style={styles.sectionText}>
              3.2 用户注册时应提供真实、准确、完整的个人信息。
            </Text>
            <Text style={styles.sectionText}>
              3.3 用户有义务保护自己的账号安全，不得将账号转借、转让给他人使用。
            </Text>
            <Text style={styles.sectionText}>
              3.4 用户如发现账号被盗用，应立即联系客服处理。
            </Text>
          </View>

          {/* 第四条：用户行为规范 */}
          <View style={styles.contentSection}>
            <Text style={styles.sectionTitle}>第四条 用户行为规范</Text>
            <Text style={styles.sectionText}>
              4.1 用户在使用本应用时，应遵守国家法律法规和本协议的规定。
            </Text>
            <Text style={styles.sectionText}>4.2 用户不得利用本应用从事以下行为：</Text>
            <View style={styles.listContainer}>
              <Text style={styles.listItem}>• 发布违法违规、暴力、色情、恐怖等不良内容</Text>
              <Text style={styles.listItem}>• 侵犯他人知识产权、肖像权、隐私权等合法权益</Text>
              <Text style={styles.listItem}>• 传播虚假信息、谣言或进行欺诈活动</Text>
              <Text style={styles.listItem}>• 恶意攻击、破坏本应用的正常运行</Text>
              <Text style={styles.listItem}>• 批量注册账号或使用自动化工具操作</Text>
            </View>
            <Text style={styles.sectionText}>
              4.3 用户应尊重他人的知识产权，不得未经授权使用他人的作品。
            </Text>
          </View>

          {/* 第五条：知识产权 */}
          <View style={styles.contentSection}>
            <Text style={styles.sectionTitle}>第五条 知识产权</Text>
            <Text style={styles.sectionText}>
              5.1 本应用的软件、界面设计、算法、商标等相关知识产权均归创视剪所有。
            </Text>
            <Text style={styles.sectionText}>
              5.2 用户通过本应用创作的内容，其知识产权归用户所有，但用户授权本应用在提供服务的必要范围内使用这些内容。
            </Text>
            <Text style={styles.sectionText}>
              5.3 用户使用本应用时，不得侵犯第三方的知识产权。
            </Text>
          </View>

          {/* 第六条：隐私保护 */}
          <View style={styles.contentSection}>
            <Text style={styles.sectionTitle}>第六条 隐私保护</Text>
            <Text style={styles.sectionText}>
              6.1 本应用重视用户隐私保护，具体的隐私处理规则请参见《隐私政策》。
            </Text>
            <Text style={styles.sectionText}>
              6.2 本应用会采取合理的技术和管理措施保护用户个人信息的安全。
            </Text>
            <Text style={styles.sectionText}>
              6.3 除法律要求或用户同意外，本应用不会向第三方泄露用户个人信息。
            </Text>
          </View>

          {/* 第七条：服务变更和中断 */}
          <View style={styles.contentSection}>
            <Text style={styles.sectionTitle}>第七条 服务变更和中断</Text>
            <Text style={styles.sectionText}>
              7.1 本应用保留随时修改、暂停或终止部分或全部服务的权利。
            </Text>
            <Text style={styles.sectionText}>
              7.2 因系统维护、升级或其他原因需要暂停服务时，本应用会提前通知用户。
            </Text>
            <Text style={styles.sectionText}>
              7.3 因不可抗力因素导致的服务中断，本应用不承担责任。
            </Text>
          </View>

          {/* 第八条：免责声明 */}
          <View style={styles.contentSection}>
            <Text style={styles.sectionTitle}>第八条 免责声明</Text>
            <Text style={styles.sectionText}>
              8.1 本应用提供的服务仅供参考，不保证其完全准确性和适用性。
            </Text>
            <Text style={styles.sectionText}>
              8.2 用户使用本应用产生的任何损失，本应用不承担责任，除非因本应用的故意或重大过失导致。
            </Text>
            <Text style={styles.sectionText}>
              8.3 本应用不承担因用户违反本协议而产生的任何法律责任。
            </Text>
          </View>

          {/* 第九条：协议的修改 */}
          <View style={styles.contentSection}>
            <Text style={styles.sectionTitle}>第九条 协议的修改</Text>
            <Text style={styles.sectionText}>
              9.1 本应用保留随时修改本协议的权利。
            </Text>
            <Text style={styles.sectionText}>
              9.2 协议修改后，本应用会通过应用内通知、公告等方式告知用户。
            </Text>
            <Text style={styles.sectionText}>
              9.3 用户继续使用本应用服务，视为同意修改后的协议。
            </Text>
          </View>

          {/* 第十条：争议解决 */}
          <View style={styles.contentSection}>
            <Text style={styles.sectionTitle}>第十条 争议解决</Text>
            <Text style={styles.sectionText}>
              10.1 本协议的解释和争议解决适用中华人民共和国法律。
            </Text>
            <Text style={styles.sectionText}>
              10.2 因本协议产生的争议，双方应首先通过友好协商解决。
            </Text>
            <Text style={styles.sectionText}>
              10.3 协商不成的，任何一方均可向有管辖权的人民法院提起诉讼。
            </Text>
          </View>

          {/* 第十一条：联系我们 */}
          <View style={styles.contentSection}>
            <Text style={styles.sectionTitle}>第十一条 联系我们</Text>
            <Text style={styles.sectionText}>
              如您对本协议有任何疑问或建议，请通过以下方式联系我们：
            </Text>
            <View style={styles.contactContainer}>
              <Text style={styles.contactItem}>邮箱：support@chuangshijian.com</Text>
              <Text style={styles.contactItem}>客服电话：400-123-4567</Text>
              <Text style={styles.contactItem}>在线客服：工作日 9:00-18:00</Text>
            </View>
          </View>

          {/* 协议结尾 */}
          <View style={styles.agreementFooter}>
            <Text style={styles.footerText}>感谢您选择创视剪，祝您创作愉快！</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default UserAgreementScreen;

