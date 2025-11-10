

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

const PrivacyPolicyScreen = () => {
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
          <FontAwesome6 
            name="arrow-left" 
            size={14} 
            color="rgba(55, 67, 106, 0.6)" 
          />
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>隐私政策</Text>
      </View>

      {/* 主要内容区域 */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 更新时间 */}
        <View style={styles.updateInfo}>
          <Text style={styles.updateText}>最后更新时间：2024年1月1日</Text>
          <Text style={styles.updateText}>生效时间：2024年1月1日</Text>
        </View>

        {/* 隐私政策内容 */}
        <View style={styles.contentContainer}>
          {/* 引言 */}
          <View style={styles.section}>
            <Text style={styles.introText}>
              欢迎使用创视剪！我们深知您对隐私的重视，本隐私政策将向您详细说明我们如何收集、使用、存储和保护您的个人信息。请您仔细阅读本政策，了解我们的隐私保护措施。
            </Text>
          </View>

          {/* 信息收集 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>一、我们收集的信息</Text>
            
            <Text style={styles.subTitle}>1.1 您主动提供的信息</Text>
            <View style={styles.listContainer}>
              <Text style={styles.listItem}>• 注册信息：手机号码、昵称、头像等</Text>
              <Text style={styles.listItem}>• 创作内容：您制作、编辑的视频作品</Text>
              <Text style={styles.listItem}>• 反馈信息：您通过客服、意见反馈等方式提供的信息</Text>
            </View>
            
            <Text style={styles.subTitle}>1.2 自动收集的信息</Text>
            <View style={styles.listContainer}>
              <Text style={styles.listItem}>• 设备信息：设备型号、操作系统版本、设备标识符等</Text>
              <Text style={styles.listItem}>• 使用信息：应用使用情况、功能偏好、操作记录等</Text>
              <Text style={styles.listItem}>• 日志信息：IP地址、访问时间、网络状态等</Text>
            </View>
          </View>

          {/* 信息使用 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>二、信息使用目的</Text>
            <Text style={styles.paragraphText}>我们收集和使用您的个人信息主要用于以下目的：</Text>
            <View style={styles.listContainer}>
              <Text style={styles.listItem}>• 为您提供视频创作、剪辑、分析等核心服务</Text>
              <Text style={styles.listItem}>• 改进和优化我们的产品功能和用户体验</Text>
              <Text style={styles.listItem}>• 进行数据分析，为您推荐更优质的内容和功能</Text>
              <Text style={styles.listItem}>• 保障账号安全，防范安全风险</Text>
              <Text style={styles.listItem}>• 遵守法律法规要求，履行法定义务</Text>
            </View>
          </View>

          {/* 信息共享 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>三、信息共享与披露</Text>
            <Text style={styles.paragraphText}>我们承诺不会向第三方出售、出租或以其他方式披露您的个人信息，除非：</Text>
            <View style={styles.listContainer}>
              <Text style={styles.listItem}>• 获得您的明确同意</Text>
              <Text style={styles.listItem}>• 为提供您要求的服务而必须共享</Text>
              <Text style={styles.listItem}>• 根据法律法规要求或政府部门要求</Text>
              <Text style={styles.listItem}>• 为保护我们的合法权益或用户安全</Text>
            </View>
          </View>

          {/* 信息存储 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>四、信息存储与安全</Text>
            
            <Text style={styles.subTitle}>4.1 存储安全</Text>
            <View style={styles.listContainer}>
              <Text style={styles.listItem}>• 采用行业标准的安全措施保护您的数据</Text>
              <Text style={styles.listItem}>• 对敏感信息进行加密存储和传输</Text>
              <Text style={styles.listItem}>• 建立完善的数据访问控制机制</Text>
            </View>
            
            <Text style={styles.subTitle}>4.2 存储期限</Text>
            <View style={styles.listContainer}>
              <Text style={styles.listItem}>• 账号信息：账号存续期间及注销后合理期限</Text>
              <Text style={styles.listItem}>• 作品数据：您主动删除或账号注销前</Text>
              <Text style={styles.listItem}>• 日志信息：不超过法律规定的保存期限</Text>
            </View>
          </View>

          {/* 用户权利 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>五、您的权利</Text>
            <Text style={styles.paragraphText}>您对自己的个人信息享有以下权利：</Text>
            <View style={styles.listContainer}>
              <Text style={styles.listItem}>• 访问权：查看我们收集的您的个人信息</Text>
              <Text style={styles.listItem}>• 更正权：要求我们更正错误或不完整的信息</Text>
              <Text style={styles.listItem}>• 删除权：要求我们删除您的个人信息</Text>
              <Text style={styles.listItem}>• 撤回同意：随时撤回您对信息处理的同意</Text>
              <Text style={styles.listItem}>• 投诉举报：向监管部门投诉举报</Text>
            </View>
          </View>

          {/* 未成年人保护 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>六、未成年人保护</Text>
            <Text style={styles.paragraphText}>我们非常重视未成年人的隐私保护：</Text>
            <View style={styles.listContainer}>
              <Text style={styles.listItem}>• 不故意收集14周岁以下未成年人的个人信息</Text>
              <Text style={styles.listItem}>• 如发现收集了未成年人信息，将立即删除</Text>
              <Text style={styles.listItem}>• 建议未成年人在监护人指导下使用我们的服务</Text>
            </View>
          </View>

          {/* 政策更新 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>七、隐私政策更新</Text>
            <Text style={styles.paragraphText}>我们可能会不时更新本隐私政策。更新后的政策将通过以下方式通知您：</Text>
            <View style={styles.listContainer}>
              <Text style={styles.listItem}>• 在应用内发布公告</Text>
              <Text style={styles.listItem}>• 通过您注册时提供的联系方式通知</Text>
              <Text style={styles.listItem}>• 在应用内显示更新后的政策文本</Text>
            </View>
          </View>

          {/* 联系我们 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>八、联系我们</Text>
            <Text style={styles.paragraphText}>如您对本隐私政策有任何疑问或建议，请通过以下方式联系我们：</Text>
            <View style={styles.listContainer}>
              <Text style={styles.listItem}>• 邮箱：privacy@chuanshijian.com</Text>
              <Text style={styles.listItem}>• 客服热线：400-123-4567</Text>
              <Text style={styles.listItem}>• 邮寄地址：北京市朝阳区xxx大厦xxx室</Text>
            </View>
            <Text style={styles.contactNote}>我们将在收到您的请求后15个工作日内给予回复。</Text>
          </View>

          {/* 结尾声明 */}
          <View style={styles.section}>
            <Text style={styles.finalStatement}>
              感谢您信任创视剪！我们将持续改进隐私保护措施，为您提供更安全、更优质的服务体验。
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PrivacyPolicyScreen;

